"""
SOUNDWOLVES API Backend Tests
Tests for: Auth (register, login, me), Events (list, featured, detail), DJs (CRUD)
"""
import pytest
import requests
import os
import uuid

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')

# Test credentials from test_credentials.md
ADMIN_EMAIL = "admin@soundwolves.com"
ADMIN_PASSWORD = "SoundWolves2026!"


class TestHealthEndpoints:
    """Health check endpoints"""
    
    def test_api_root(self):
        """Test API root returns status"""
        response = requests.get(f"{BASE_URL}/api/")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "running"
        print("✓ API root endpoint working")
    
    def test_health_endpoint(self):
        """Test health endpoint"""
        response = requests.get(f"{BASE_URL}/api/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "healthy"
        print("✓ Health endpoint working")


class TestAuthEndpoints:
    """Authentication endpoint tests"""
    
    def test_register_new_user(self):
        """Test user registration creates new user"""
        unique_email = f"test_{uuid.uuid4().hex[:8]}@example.com"
        response = requests.post(f"{BASE_URL}/api/auth/register", json={
            "email": unique_email,
            "password": "test123456",
            "name": "Test User"
        })
        assert response.status_code == 200
        data = response.json()
        assert "user_id" in data
        assert data["email"] == unique_email.lower()
        assert data["name"] == "Test User"
        assert data["role"] == "user"
        assert "password_hash" not in data  # Should not expose password
        print(f"✓ User registration successful: {unique_email}")
    
    def test_register_duplicate_email(self):
        """Test registration with existing email fails"""
        # First registration
        unique_email = f"dup_{uuid.uuid4().hex[:8]}@example.com"
        requests.post(f"{BASE_URL}/api/auth/register", json={
            "email": unique_email,
            "password": "test123456",
            "name": "First User"
        })
        # Second registration with same email
        response = requests.post(f"{BASE_URL}/api/auth/register", json={
            "email": unique_email,
            "password": "test123456",
            "name": "Second User"
        })
        assert response.status_code == 400
        data = response.json()
        assert "already registered" in data["detail"].lower()
        print("✓ Duplicate email registration correctly rejected")
    
    def test_login_admin_success(self):
        """Test admin login with correct credentials"""
        session = requests.Session()
        response = session.post(f"{BASE_URL}/api/auth/login", json={
            "email": ADMIN_EMAIL,
            "password": ADMIN_PASSWORD
        })
        assert response.status_code == 200
        data = response.json()
        assert data["email"] == ADMIN_EMAIL
        assert data["role"] == "admin"
        assert "password_hash" not in data
        # Check cookies are set
        assert "access_token" in session.cookies or response.cookies.get("access_token")
        print("✓ Admin login successful")
    
    def test_login_wrong_password(self):
        """Test login with wrong password returns 401"""
        response = requests.post(f"{BASE_URL}/api/auth/login", json={
            "email": ADMIN_EMAIL,
            "password": "wrongpassword"
        })
        assert response.status_code == 401
        data = response.json()
        assert "invalid" in data["detail"].lower()
        print("✓ Wrong password correctly rejected with 401")
    
    def test_login_nonexistent_user(self):
        """Test login with non-existent email returns 401"""
        response = requests.post(f"{BASE_URL}/api/auth/login", json={
            "email": "nonexistent@example.com",
            "password": "anypassword"
        })
        assert response.status_code == 401
        print("✓ Non-existent user login correctly rejected")
    
    def test_auth_me_without_token(self):
        """Test /auth/me without token returns 401"""
        response = requests.get(f"{BASE_URL}/api/auth/me")
        assert response.status_code == 401
        print("✓ /auth/me without token correctly returns 401")
    
    def test_auth_me_with_session(self):
        """Test /auth/me with valid session returns user data"""
        session = requests.Session()
        # Login first
        login_response = session.post(f"{BASE_URL}/api/auth/login", json={
            "email": ADMIN_EMAIL,
            "password": ADMIN_PASSWORD
        })
        assert login_response.status_code == 200
        
        # Now check /me
        me_response = session.get(f"{BASE_URL}/api/auth/me")
        assert me_response.status_code == 200
        data = me_response.json()
        assert data["email"] == ADMIN_EMAIL
        assert "password_hash" not in data
        print("✓ /auth/me with session returns user data")
    
    def test_logout(self):
        """Test logout clears session"""
        session = requests.Session()
        # Login
        session.post(f"{BASE_URL}/api/auth/login", json={
            "email": ADMIN_EMAIL,
            "password": ADMIN_PASSWORD
        })
        # Logout
        logout_response = session.post(f"{BASE_URL}/api/auth/logout")
        assert logout_response.status_code == 200
        
        # Verify session is cleared
        me_response = session.get(f"{BASE_URL}/api/auth/me")
        assert me_response.status_code == 401
        print("✓ Logout clears session correctly")


class TestEventsEndpoints:
    """Events endpoint tests"""
    
    def test_list_events(self):
        """Test GET /api/events returns list of events"""
        response = requests.get(f"{BASE_URL}/api/events")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        assert len(data) == 5  # Should have 5 seeded events
        print(f"✓ Events list returned {len(data)} events")
    
    def test_events_have_correct_structure(self):
        """Test events have required fields"""
        response = requests.get(f"{BASE_URL}/api/events")
        data = response.json()
        
        for event in data:
            assert "event_id" in event
            assert "title" in event
            assert "venue" in event
            assert "date" in event
            assert "status" in event
            assert event["status"] in ["confirmed", "coming_soon"]
        print("✓ All events have correct structure")
    
    def test_events_status_distribution(self):
        """Test 1 confirmed event and 4 coming_soon events"""
        response = requests.get(f"{BASE_URL}/api/events")
        data = response.json()
        
        confirmed = [e for e in data if e["status"] == "confirmed"]
        coming_soon = [e for e in data if e["status"] == "coming_soon"]
        
        assert len(confirmed) == 1
        assert len(coming_soon) == 4
        print(f"✓ Events status: {len(confirmed)} confirmed, {len(coming_soon)} coming_soon")
    
    def test_featured_event(self):
        """Test GET /api/events/featured returns Techno Takeover"""
        response = requests.get(f"{BASE_URL}/api/events/featured")
        assert response.status_code == 200
        data = response.json()
        
        assert data["event_id"] == "evt_techno_takeover"
        assert data["title"] == "Techno Takeover"
        assert data["status"] == "confirmed"
        assert data["featured"] == True
        assert "STOON" in data["artist"]
        assert data["venue"] == "XL Nightlife"
        print("✓ Featured event is Techno Takeover")
    
    def test_techno_takeover_details(self):
        """Test Techno Takeover event has all required details"""
        response = requests.get(f"{BASE_URL}/api/events/evt_techno_takeover")
        assert response.status_code == 200
        data = response.json()
        
        # Check basic info
        assert data["title"] == "Techno Takeover"
        assert data["date"] == "Apr 24, 2026"
        assert data["venue"] == "XL Nightlife"
        assert "Elizabeth" in data["address"]
        
        # Check performers
        assert "STOON" in data["performers"]
        assert "OM" in data["performers"]
        assert "ZLATI" in data["performers"]
        assert "SHIVGA" in data["performers"]
        
        # Check ticket tiers
        assert len(data["ticketTiers"]) == 2
        ga_tier = data["ticketTiers"][0]
        vip_tier = data["ticketTiers"][1]
        assert ga_tier["name"] == "General Admission"
        assert ga_tier["price"] == 30
        assert vip_tier["name"] == "VIP Experience"
        assert vip_tier["price"] == 75
        
        # Check flyer image
        assert "8csz0f26_Flyer" in data["flyerImage"]
        
        print("✓ Techno Takeover has all required details")
    
    def test_get_event_by_id(self):
        """Test GET /api/events/{event_id} returns specific event"""
        response = requests.get(f"{BASE_URL}/api/events/evt_summer_kickoff")
        assert response.status_code == 200
        data = response.json()
        assert data["event_id"] == "evt_summer_kickoff"
        assert data["title"] == "Summer Kickoff Party"
        assert data["status"] == "coming_soon"
        print("✓ Get event by ID working")
    
    def test_get_nonexistent_event(self):
        """Test GET /api/events/{event_id} with invalid ID returns 404"""
        response = requests.get(f"{BASE_URL}/api/events/evt_nonexistent")
        assert response.status_code == 404
        print("✓ Non-existent event returns 404")


class TestDJsEndpoints:
    """DJ CRUD endpoint tests"""
    
    def test_list_djs(self):
        """Test GET /api/djs returns list"""
        response = requests.get(f"{BASE_URL}/api/djs")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        print(f"✓ DJs list returned {len(data)} DJs")
    
    def test_create_dj_profile(self):
        """Test POST /api/djs creates new DJ profile"""
        unique_email = f"dj_{uuid.uuid4().hex[:8]}@test.com"
        response = requests.post(f"{BASE_URL}/api/djs", json={
            "name": "TEST DJ Phoenix",
            "email": unique_email,
            "phone": "+1 555-123-4567",
            "tagline": "Mixing Culture & Bass",
            "bio": "Professional DJ specializing in Bollywood and EDM fusion",
            "experience": "5 years",
            "genres": ["Bollywood", "EDM", "House"],
            "cities": ["New York", "Jersey City"],
            "instagram": "@djphoenix",
            "website": "https://djphoenix.com",
            "soundcloud": "https://soundcloud.com/djphoenix",
            "priceMin": "500",
            "priceMax": "2000",
            "image": "https://example.com/photo.jpg"
        })
        assert response.status_code == 200
        data = response.json()
        
        # Verify response structure
        assert "dj_id" in data
        assert data["dj_id"].startswith("dj_")
        assert data["name"] == "TEST DJ Phoenix"
        assert data["email"] == unique_email.lower()
        assert data["tagline"] == "Mixing Culture & Bass"
        assert "Bollywood" in data["genres"]
        assert data["priceRange"] == "$500 - $2000"
        assert data["verified"] == False
        assert data["rating"] == 5.0
        
        print(f"✓ DJ profile created: {data['dj_id']}")
        return data["dj_id"]
    
    def test_create_dj_duplicate_email(self):
        """Test creating DJ with duplicate email fails"""
        unique_email = f"dupedj_{uuid.uuid4().hex[:8]}@test.com"
        # First creation
        requests.post(f"{BASE_URL}/api/djs", json={
            "name": "First DJ",
            "email": unique_email,
            "genres": ["EDM"],
            "cities": ["New York"]
        })
        # Second creation with same email
        response = requests.post(f"{BASE_URL}/api/djs", json={
            "name": "Second DJ",
            "email": unique_email,
            "genres": ["House"],
            "cities": ["Brooklyn"]
        })
        assert response.status_code == 400
        assert "already exists" in response.json()["detail"].lower()
        print("✓ Duplicate DJ email correctly rejected")
    
    def test_get_dj_by_id(self):
        """Test GET /api/djs/{dj_id} returns specific DJ"""
        # First create a DJ
        unique_email = f"getdj_{uuid.uuid4().hex[:8]}@test.com"
        create_response = requests.post(f"{BASE_URL}/api/djs", json={
            "name": "TEST Get DJ",
            "email": unique_email,
            "genres": ["Techno"],
            "cities": ["Newark"]
        })
        dj_id = create_response.json()["dj_id"]
        
        # Then get it
        response = requests.get(f"{BASE_URL}/api/djs/{dj_id}")
        assert response.status_code == 200
        data = response.json()
        assert data["dj_id"] == dj_id
        assert data["name"] == "TEST Get DJ"
        print(f"✓ Get DJ by ID working: {dj_id}")
    
    def test_get_nonexistent_dj(self):
        """Test GET /api/djs/{dj_id} with invalid ID returns 404"""
        response = requests.get(f"{BASE_URL}/api/djs/dj_nonexistent")
        assert response.status_code == 404
        print("✓ Non-existent DJ returns 404")
    
    def test_dj_auto_generated_fields(self):
        """Test DJ profile has auto-generated fields"""
        unique_email = f"autogen_{uuid.uuid4().hex[:8]}@test.com"
        response = requests.post(f"{BASE_URL}/api/djs", json={
            "name": "TEST Auto DJ",
            "email": unique_email,
            "genres": ["Hip Hop", "R&B"],
            "cities": ["Brooklyn"]
        })
        data = response.json()
        
        # Check auto-generated tagline
        assert "DJ" in data["tagline"]
        
        # Check auto-generated bio
        assert "Professional DJ" in data["bio"]
        
        # Check default image
        assert "unsplash" in data["image"]
        
        # Check default values
        assert data["followers"] == "0"
        assert data["upcomingShows"] == 0
        assert data["totalBookings"] == 0
        
        print("✓ DJ auto-generated fields working")


class TestAuthFlow:
    """End-to-end auth flow tests"""
    
    def test_register_login_me_logout_flow(self):
        """Test complete auth flow: register -> login -> me -> logout"""
        session = requests.Session()
        unique_email = f"flow_{uuid.uuid4().hex[:8]}@example.com"
        
        # 1. Register
        reg_response = session.post(f"{BASE_URL}/api/auth/register", json={
            "email": unique_email,
            "password": "flowtest123",
            "name": "Flow Test User"
        })
        assert reg_response.status_code == 200
        print("  Step 1: Registration successful")
        
        # 2. Check /me after registration (should work due to auto-login)
        me_response = session.get(f"{BASE_URL}/api/auth/me")
        assert me_response.status_code == 200
        assert me_response.json()["email"] == unique_email.lower()
        print("  Step 2: /me after registration works")
        
        # 3. Logout
        logout_response = session.post(f"{BASE_URL}/api/auth/logout")
        assert logout_response.status_code == 200
        print("  Step 3: Logout successful")
        
        # 4. Verify logged out
        me_after_logout = session.get(f"{BASE_URL}/api/auth/me")
        assert me_after_logout.status_code == 401
        print("  Step 4: Session cleared after logout")
        
        # 5. Login again
        login_response = session.post(f"{BASE_URL}/api/auth/login", json={
            "email": unique_email,
            "password": "flowtest123"
        })
        assert login_response.status_code == 200
        print("  Step 5: Re-login successful")
        
        # 6. Verify logged in
        me_after_login = session.get(f"{BASE_URL}/api/auth/me")
        assert me_after_login.status_code == 200
        print("  Step 6: /me after re-login works")
        
        print("✓ Complete auth flow test passed")


if __name__ == "__main__":
    pytest.main([__file__, "-v", "--tb=short"])
