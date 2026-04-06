from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

from fastapi import FastAPI, APIRouter, HTTPException, Request, Response
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import uuid
import bcrypt
import jwt
import asyncio
import requests as http_requests
from datetime import datetime, timezone, timedelta
from pydantic import BaseModel
from typing import List, Optional

# Logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# MongoDB
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# App
app = FastAPI(title="SOUNDWOLVES API")
api_router = APIRouter(prefix="/api")

# JWT Config
JWT_ALGORITHM = "HS256"


def get_jwt_secret():
    return os.environ["JWT_SECRET"]


def hash_password(password: str) -> str:
    salt = bcrypt.gensalt()
    return bcrypt.hashpw(password.encode("utf-8"), salt).decode("utf-8")


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return bcrypt.checkpw(plain_password.encode("utf-8"), hashed_password.encode("utf-8"))


def create_access_token(user_id: str, email: str) -> str:
    payload = {
        "sub": user_id,
        "email": email,
        "exp": datetime.now(timezone.utc) + timedelta(hours=1),
        "type": "access"
    }
    return jwt.encode(payload, get_jwt_secret(), algorithm=JWT_ALGORITHM)


def create_refresh_token(user_id: str) -> str:
    payload = {
        "sub": user_id,
        "exp": datetime.now(timezone.utc) + timedelta(days=7),
        "type": "refresh"
    }
    return jwt.encode(payload, get_jwt_secret(), algorithm=JWT_ALGORITHM)


def set_auth_cookies(response: Response, access_token: str, refresh_token: str):
    response.set_cookie(
        key="access_token", value=access_token,
        httponly=True, secure=False, samesite="lax",
        max_age=3600, path="/"
    )
    response.set_cookie(
        key="refresh_token", value=refresh_token,
        httponly=True, secure=False, samesite="lax",
        max_age=604800, path="/"
    )


async def get_current_user(request: Request) -> dict:
    token = request.cookies.get("access_token")
    if not token:
        auth = request.headers.get("Authorization", "")
        if auth.startswith("Bearer "):
            token = auth[7:]
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(token, get_jwt_secret(), algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Invalid token type")
        user = await db.users.find_one({"user_id": payload["sub"]}, {"_id": 0})
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        user.pop("password_hash", None)
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")


# =================== MODELS ===================

class UserRegister(BaseModel):
    email: str
    password: str
    name: str


class UserLogin(BaseModel):
    email: str
    password: str


class GoogleCallbackData(BaseModel):
    session_id: str


class DJCreate(BaseModel):
    name: str
    email: str
    phone: str = ""
    tagline: str = ""
    bio: str = ""
    experience: str = ""
    genres: List[str] = []
    cities: List[str] = []
    instagram: str = ""
    website: str = ""
    soundcloud: str = ""
    priceMin: str = ""
    priceMax: str = ""
    image: str = ""


# =================== AUTH ROUTES ===================

@api_router.post("/auth/register")
async def auth_register(data: UserRegister, response: Response):
    email = data.email.lower().strip()
    existing = await db.users.find_one({"email": email})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    user_id = f"user_{uuid.uuid4().hex[:12]}"
    hashed = hash_password(data.password)
    await db.users.insert_one({
        "user_id": user_id,
        "email": email,
        "name": data.name,
        "password_hash": hashed,
        "role": "user",
        "auth_provider": "email",
        "picture": "",
        "created_at": datetime.now(timezone.utc).isoformat()
    })

    access_token = create_access_token(user_id, email)
    refresh = create_refresh_token(user_id)
    set_auth_cookies(response, access_token, refresh)

    return {"user_id": user_id, "email": email, "name": data.name, "role": "user"}


@api_router.post("/auth/login")
async def auth_login(data: UserLogin, request: Request, response: Response):
    email = data.email.lower().strip()

    ip = request.client.host if request.client else "unknown"
    identifier = f"{ip}:{email}"
    attempts_doc = await db.login_attempts.find_one({"identifier": identifier})
    if attempts_doc and attempts_doc.get("count", 0) >= 5:
        locked_until = attempts_doc.get("locked_until")
        if locked_until:
            if isinstance(locked_until, str):
                locked_until = datetime.fromisoformat(locked_until)
            if locked_until.tzinfo is None:
                locked_until = locked_until.replace(tzinfo=timezone.utc)
            if locked_until > datetime.now(timezone.utc):
                raise HTTPException(status_code=429, detail="Too many login attempts. Try again in 15 minutes.")
            else:
                await db.login_attempts.delete_one({"identifier": identifier})

    user = await db.users.find_one({"email": email}, {"_id": 0})

    if not user or not user.get("password_hash"):
        await db.login_attempts.update_one(
            {"identifier": identifier},
            {"$inc": {"count": 1}, "$set": {"locked_until": (datetime.now(timezone.utc) + timedelta(minutes=15)).isoformat()}},
            upsert=True
        )
        raise HTTPException(status_code=401, detail="Invalid email or password")

    if not verify_password(data.password, user["password_hash"]):
        await db.login_attempts.update_one(
            {"identifier": identifier},
            {"$inc": {"count": 1}, "$set": {"locked_until": (datetime.now(timezone.utc) + timedelta(minutes=15)).isoformat()}},
            upsert=True
        )
        raise HTTPException(status_code=401, detail="Invalid email or password")

    await db.login_attempts.delete_one({"identifier": identifier})

    access_token = create_access_token(user["user_id"], email)
    refresh = create_refresh_token(user["user_id"])
    set_auth_cookies(response, access_token, refresh)

    user.pop("password_hash", None)
    return user


@api_router.post("/auth/logout")
async def auth_logout(response: Response):
    response.delete_cookie("access_token", path="/")
    response.delete_cookie("refresh_token", path="/")
    return {"message": "Logged out"}


@api_router.get("/auth/me")
async def auth_me(request: Request):
    return await get_current_user(request)


@api_router.post("/auth/refresh")
async def auth_refresh(request: Request, response: Response):
    token = request.cookies.get("refresh_token")
    if not token:
        raise HTTPException(status_code=401, detail="No refresh token")
    try:
        payload = jwt.decode(token, get_jwt_secret(), algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "refresh":
            raise HTTPException(status_code=401, detail="Invalid token type")
        user = await db.users.find_one({"user_id": payload["sub"]}, {"_id": 0})
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        new_access = create_access_token(user["user_id"], user["email"])
        response.set_cookie(
            key="access_token", value=new_access,
            httponly=True, secure=False, samesite="lax",
            max_age=3600, path="/"
        )
        user.pop("password_hash", None)
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Refresh token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid refresh token")


@api_router.post("/auth/google/callback")
async def auth_google_callback(data: GoogleCallbackData, response: Response):
    try:
        resp = await asyncio.to_thread(
            lambda: http_requests.get(
                "https://demobackend.emergentagent.com/auth/v1/env/oauth/session-data",
                headers={"X-Session-ID": data.session_id},
                timeout=10
            )
        )
    except Exception as e:
        logger.error(f"Google auth error: {e}")
        raise HTTPException(status_code=401, detail="Failed to verify Google session")

    if resp.status_code != 200:
        raise HTTPException(status_code=401, detail="Invalid Google session")

    google_data = resp.json()
    email = google_data["email"].lower()

    existing = await db.users.find_one({"email": email}, {"_id": 0})
    if existing:
        user_id = existing["user_id"]
        await db.users.update_one(
            {"user_id": user_id},
            {"$set": {
                "name": google_data.get("name", existing.get("name", "")),
                "picture": google_data.get("picture", ""),
            }}
        )
    else:
        user_id = f"user_{uuid.uuid4().hex[:12]}"
        await db.users.insert_one({
            "user_id": user_id,
            "email": email,
            "name": google_data.get("name", ""),
            "picture": google_data.get("picture", ""),
            "role": "user",
            "auth_provider": "google",
            "created_at": datetime.now(timezone.utc).isoformat()
        })

    access_token = create_access_token(user_id, email)
    refresh = create_refresh_token(user_id)
    set_auth_cookies(response, access_token, refresh)

    user = await db.users.find_one({"user_id": user_id}, {"_id": 0})
    user.pop("password_hash", None)
    return user


# =================== DJ ROUTES ===================

@api_router.get("/djs")
async def list_djs():
    djs = await db.djs.find({}, {"_id": 0}).to_list(1000)
    return djs


@api_router.get("/djs/{dj_id}")
async def get_dj(dj_id: str):
    dj = await db.djs.find_one({"dj_id": dj_id}, {"_id": 0})
    if not dj:
        raise HTTPException(status_code=404, detail="DJ not found")
    return dj


@api_router.post("/djs")
async def create_dj(data: DJCreate):
    existing = await db.djs.find_one({"email": data.email.lower().strip()})
    if existing:
        raise HTTPException(status_code=400, detail="A DJ profile with this email already exists")

    dj_id = f"dj_{uuid.uuid4().hex[:12]}"

    price_range = "Contact for pricing"
    if data.priceMin and data.priceMax:
        price_range = f"${data.priceMin} - ${data.priceMax}"

    tagline = data.tagline
    if not tagline:
        tagline = f"{', '.join(data.genres[:2])} DJ" if data.genres else "DJ"

    bio = data.bio
    if not bio:
        bio = f"Professional DJ specializing in {' and '.join(data.genres[:2])} music." if len(data.genres) >= 2 else "Professional DJ."

    dj_doc = {
        "dj_id": dj_id,
        "name": data.name,
        "email": data.email.lower().strip(),
        "phone": data.phone,
        "tagline": tagline,
        "specialty": " \u00b7 ".join(data.genres[:3]) if data.genres else "",
        "genres": data.genres,
        "cities": data.cities,
        "bio": bio,
        "experience": data.experience,
        "image": data.image or "https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=400",
        "coverImage": "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200",
        "socialMedia": {
            "instagram": data.instagram,
            "instagramUrl": f"https://instagram.com/{data.instagram.replace('@', '')}" if data.instagram else "",
            "website": data.website,
            "soundcloud": data.soundcloud
        },
        "priceRange": price_range,
        "rating": 5.0,
        "totalBookings": 0,
        "totalReviews": 0,
        "followers": "0",
        "followersCount": 0,
        "upcomingShows": 0,
        "verified": False,
        "registeredAt": datetime.now(timezone.utc).isoformat(),
        "created_at": datetime.now(timezone.utc).isoformat()
    }

    await db.djs.insert_one(dj_doc)
    dj_doc.pop("_id", None)
    return dj_doc


# =================== EVENT ROUTES ===================

@api_router.get("/events")
async def list_events():
    events = await db.events.find({}, {"_id": 0}).to_list(1000)
    return events


@api_router.get("/events/featured")
async def get_featured_event():
    event = await db.events.find_one({"featured": True, "status": "confirmed"}, {"_id": 0})
    if not event:
        raise HTTPException(status_code=404, detail="No featured event")
    return event


@api_router.get("/events/{event_id}")
async def get_event(event_id: str):
    event = await db.events.find_one({"event_id": event_id}, {"_id": 0})
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    return event


# =================== HEALTH ===================

@api_router.get("/")
async def root():
    return {"message": "SOUNDWOLVES API", "status": "running"}


@api_router.get("/health")
async def health():
    return {"status": "healthy"}


# =================== SEED DATA ===================

FLYER_URL = "https://customer-assets.emergentagent.com/job_5c73e449-56d1-470a-8d5f-07596fee4dab/artifacts/8csz0f26_Flyer%202.png"


async def seed_admin():
    admin_email = os.environ.get("ADMIN_EMAIL", "admin@soundwolves.com")
    admin_password = os.environ.get("ADMIN_PASSWORD", "SoundWolves2026!")

    existing = await db.users.find_one({"email": admin_email})
    if not existing:
        user_id = f"user_{uuid.uuid4().hex[:12]}"
        hashed = hash_password(admin_password)
        await db.users.insert_one({
            "user_id": user_id,
            "email": admin_email,
            "name": "Admin",
            "password_hash": hashed,
            "role": "admin",
            "auth_provider": "email",
            "picture": "",
            "created_at": datetime.now(timezone.utc).isoformat()
        })
        logger.info(f"Admin user seeded: {admin_email}")
    elif existing and not verify_password(admin_password, existing.get("password_hash", "")):
        await db.users.update_one(
            {"email": admin_email},
            {"$set": {"password_hash": hash_password(admin_password)}}
        )
        logger.info("Admin password updated")


async def seed_events():
    count = await db.events.count_documents({})
    if count > 0:
        return

    now = datetime.now(timezone.utc).isoformat()
    events_data = [
        {
            "event_id": "evt_techno_takeover",
            "title": "Techno Takeover",
            "subtitle": "XL Nightlife",
            "artist": "STOON, OM, ZLATI, SHIVGA",
            "performers": ["STOON", "OM", "ZLATI", "SHIVGA"],
            "venue": "XL Nightlife",
            "address": "323 Broad St, Elizabeth, NJ",
            "city": "Elizabeth",
            "state": "NJ",
            "date": "Apr 24, 2026",
            "dateISO": "2026-04-24T21:00:00",
            "time": "9:00 PM",
            "endTime": "2:00 AM",
            "doorTime": "9:00 PM",
            "image": FLYER_URL,
            "flyerImage": FLYER_URL,
            "price": "$20",
            "priceNum": 20,
            "vipPrice": "$40",
            "vipPriceNum": 40,
            "tags": ["Techno", "Live DJs", "Nightclub"],
            "attendees": 0,
            "capacity": 300,
            "trending": True,
            "featured": True,
            "category": "techno",
            "status": "confirmed",
            "description": "XL Nightlife presents Techno Takeover featuring STOON, OM, ZLATI, and SHIVGA. An electrifying night of non-stop techno beats at Elizabeth's premier nightlife venue.",
            "highlights": [
                "4 Live DJ Performances",
                "Premium Sound System",
                "Doors Open at 9 PM",
                "Party Until 2 AM",
                "21+ Event"
            ],
            "sponsors": ["Bollywood Bash", "SoundWolves", "MSE Production House", "JSF Productions", "Green Leaf", "Gooey Gestures", "Batuka"],
            "ticketTiers": [
                {"name": "General Admission", "price": 20, "available": 200, "perks": ["Entry to main floor", "Access until 2AM"]},
                {"name": "VIP Experience", "price": 40, "available": 50, "perks": ["VIP area access", "Priority entry", "Complimentary drink"]}
            ],
            "ticketLinks": [
                {"platform": "Eventbrite", "url": "https://www.eventbrite.com/e/techno-takeover-tickets-1984981243333", "icon": "eventbrite"},
                {"platform": "POSH", "url": "https://posh.vip/e/techno-takeover-2", "icon": "posh"}
            ],
            "ticketLink": "",
            "ageRestriction": "21+",
            "created_at": now
        },
        {
            "event_id": "evt_summer_kickoff",
            "title": "Summer Kickoff Party",
            "artist": "TBA",
            "performers": [],
            "venue": "Sony Hall",
            "address": "235 W 46th St, New York, NY 10036",
            "city": "New York",
            "state": "NY",
            "date": "Jun 14, 2026",
            "dateISO": "2026-06-14T21:00:00",
            "time": "TBA",
            "endTime": "TBA",
            "image": "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800",
            "price": "TBA",
            "priceNum": 0,
            "vipPrice": "TBA",
            "vipPriceNum": 0,
            "tags": ["Summer", "NYC"],
            "attendees": 0,
            "capacity": 500,
            "trending": False,
            "featured": False,
            "category": "edm",
            "status": "coming_soon",
            "description": "Details coming soon. Stay tuned!",
            "highlights": [],
            "sponsors": [],
            "ticketTiers": [],
            "ticketLink": "",
            "ageRestriction": "21+",
            "created_at": now
        },
        {
            "event_id": "evt_bollywood_nights",
            "title": "Bollywood Nights NYC",
            "artist": "TBA",
            "performers": [],
            "venue": "Brooklyn Bowl",
            "address": "61 Wythe Ave, Brooklyn, NY 11249",
            "city": "Brooklyn",
            "state": "NY",
            "date": "Jul 19, 2026",
            "dateISO": "2026-07-19T22:00:00",
            "time": "TBA",
            "endTime": "TBA",
            "image": "https://images.unsplash.com/photo-1744313930610-1649242d1fcd?w=800",
            "price": "TBA",
            "priceNum": 0,
            "vipPrice": "TBA",
            "vipPriceNum": 0,
            "tags": ["Bollywood", "NYC"],
            "attendees": 0,
            "capacity": 600,
            "trending": False,
            "featured": False,
            "category": "bollywood",
            "status": "coming_soon",
            "description": "Details coming soon. Stay tuned!",
            "highlights": [],
            "sponsors": [],
            "ticketTiers": [],
            "ticketLink": "",
            "ageRestriction": "21+",
            "created_at": now
        },
        {
            "event_id": "evt_rooftop_sessions",
            "title": "Jersey City Rooftop Sessions",
            "artist": "TBA",
            "performers": [],
            "venue": "Rooftop at Exchange Place",
            "address": "30 Hudson St, Jersey City, NJ 07302",
            "city": "Jersey City",
            "state": "NJ",
            "date": "Aug 9, 2026",
            "dateISO": "2026-08-09T18:00:00",
            "time": "TBA",
            "endTime": "TBA",
            "image": "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800",
            "price": "TBA",
            "priceNum": 0,
            "vipPrice": "TBA",
            "vipPriceNum": 0,
            "tags": ["Rooftop", "NJ"],
            "attendees": 0,
            "capacity": 300,
            "trending": False,
            "featured": False,
            "category": "special",
            "status": "coming_soon",
            "description": "Details coming soon. Stay tuned!",
            "highlights": [],
            "sponsors": [],
            "ticketTiers": [],
            "ticketLink": "",
            "ageRestriction": "21+",
            "created_at": now
        },
        {
            "event_id": "evt_diwali_2026",
            "title": "Diwali Spectacular 2026",
            "artist": "TBA",
            "performers": [],
            "venue": "Sony Hall",
            "address": "235 W 46th St, New York, NY 10036",
            "city": "New York",
            "state": "NY",
            "date": "Oct 25, 2026",
            "dateISO": "2026-10-25T21:00:00",
            "time": "TBA",
            "endTime": "TBA",
            "image": "https://images.unsplash.com/photo-1454321717968-d243ade71663?w=800",
            "price": "TBA",
            "priceNum": 0,
            "vipPrice": "TBA",
            "vipPriceNum": 0,
            "tags": ["Diwali", "NYC"],
            "attendees": 0,
            "capacity": 700,
            "trending": False,
            "featured": False,
            "category": "bollywood",
            "status": "coming_soon",
            "description": "Details coming soon. Stay tuned!",
            "highlights": [],
            "sponsors": [],
            "ticketTiers": [],
            "ticketLink": "",
            "ageRestriction": "21+",
            "created_at": now
        }
    ]

    await db.events.insert_many(events_data)
    logger.info(f"Seeded {len(events_data)} events")


# =================== STARTUP / SHUTDOWN ===================

@app.on_event("startup")
async def startup():
    await db.users.create_index("email", unique=True)
    await db.users.create_index("user_id", unique=True)
    await db.djs.create_index("dj_id", unique=True)
    await db.djs.create_index("email")
    await db.events.create_index("event_id", unique=True)
    await db.login_attempts.create_index("identifier")

    await seed_admin()
    await seed_events()
    logger.info("SOUNDWOLVES API started successfully")


@app.on_event("shutdown")
async def shutdown():
    client.close()


# Include router
app.include_router(api_router)

# CORS
frontend_url = os.environ.get("FRONTEND_URL", "http://localhost:3000")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[frontend_url, "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
