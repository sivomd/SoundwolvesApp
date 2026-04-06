# Auth Testing Playbook - SOUNDWOLVES

## Step 1: Create Test User & Session
```bash
mongosh --eval "
use('test_database');
var userId = 'test-user-' + Date.now();
var sessionToken = 'test_session_' + Date.now();
db.users.insertOne({
  user_id: userId,
  email: 'test.user.' + Date.now() + '@example.com',
  name: 'Test User',
  picture: 'https://via.placeholder.com/150',
  created_at: new Date()
});
print('User ID: ' + userId);
"
```

## Step 2: Test Backend API
```bash
API_URL="https://dj-network-ny.preview.emergentagent.com"

# Test register
curl -X POST "$API_URL/api/auth/register" \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123456","name":"Test"}'

# Test login
curl -X POST "$API_URL/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@soundwolves.com","password":"SoundWolves2026!"}'

# Test auth/me with cookie
curl -X GET "$API_URL/api/auth/me" \
  -H "Cookie: access_token=TOKEN_FROM_LOGIN"
```

## Step 3: Browser Testing
```javascript
// For browser tests, login first then test protected routes
await page.goto("https://dj-network-ny.preview.emergentagent.com/login");
// Fill login form and submit
```

## Checklist
- User document has user_id field
- Session uses JWT tokens in httpOnly cookies
- All queries use {"_id": 0} projection
- API returns user data without password_hash
- Dashboard loads after login
