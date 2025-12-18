# 01 - Server Basics

A simple client-server communication example demonstrating HTTP request/response fundamentals.

## 📁 Project Structure

```
01-server-basics/
├── backend/              # Spring Boot REST API
│   ├── DemoApplication.java
│   ├── DemoController.java
│   ├── pom.xml
│   └── application.properties
└── frontend/             # HTML/JavaScript client
    ├── index.html
    └── app.js
```

## 🎯 What You'll Learn

- Basic HTTP request/response cycle
- RESTful API endpoints
- HTTP headers (standard and custom)
- JSON data exchange
- CORS (Cross-Origin Resource Sharing) basics
- Fetch API usage in JavaScript

## 🚀 Running the Example

### Backend (Spring Boot)

1. Navigate to the backend directory:
```bash
cd security-learning/01-server-basics/backend
```

2. Run the Spring Boot application:
```bash
mvn spring-boot:run
```

Or if you have Java 17+ installed:
```bash
javac -d . DemoApplication.java DemoController.java
java com.example.demo.DemoApplication
```

The server will start on `http://localhost:8080`

### Frontend

1. Open `frontend/index.html` in your web browser
2. Click the buttons to test different endpoints
3. Open the browser's Developer Console (F12) to see detailed output

Alternatively, you can serve it with a simple HTTP server:
```bash
cd security-learning/01-server-basics/frontend
python3 -m http.server 3000
# Then open http://localhost:3000
```

## 📡 API Endpoints

### GET /hello
Simple greeting endpoint

**Response:**
```
Hello from Server!
```

**Headers:**
- `Content-Type: text/plain`

### GET /user-data
Returns user data with custom headers

**Response:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "timestamp": 1734348645000
}
```

**Custom Headers:**
- `X-Custom-Header: MyValue`
- `Cache-Control: no-cache`

## 🔍 What's Happening?

### Request Flow
1. **Client (Browser)** sends HTTP GET request to server
2. **Server** receives request, logs timestamp
3. **Server** processes request in controller method
4. **Server** sends response with headers and body
5. **Client** receives response and displays data

### Response Anatomy

```javascript
// Status Line
Status: 200 OK

// Headers
Content-Type: application/json
X-Custom-Header: MyValue
Cache-Control: no-cache
Date: Tue, 16 Dec 2024 10:30:45 GMT

// Body
{"name":"John Doe","email":"john@example.com","timestamp":1734348645000}
```

## 🛠️ Technologies Used

**Backend:**
- Java 17
- Spring Boot 3.2.0
- Spring Web (REST)

**Frontend:**
- HTML5
- JavaScript (Fetch API)
- CSS3

## 🔐 Security Considerations

> ⚠️ **This is a basic example for learning purposes**

Current security issues:
- CORS is set to `*` (allows all origins)
- No authentication or authorization
- No input validation
- No rate limiting
- No HTTPS

These will be addressed in later security topics:
- **02-cors**: Proper CORS configuration
- **03-authentication**: User authentication
- **04-authorization**: Access control
- **05-encryption**: HTTPS and data encryption

## 📚 Next Steps

1. Try modifying the endpoints
2. Add more data fields to the response
3. Experiment with different HTTP methods (POST, PUT, DELETE)
4. Add request parameters and body handling
5. Move on to **02-cors** to learn about cross-origin security

## 🧪 Testing with curl

```bash
# Test /hello endpoint
curl http://localhost:8080/hello

# Test /user-data endpoint with headers
curl -v http://localhost:8080/user-data
```

## 📖 Key Concepts

- **HTTP Methods**: GET, POST, PUT, DELETE
- **Status Codes**: 200 OK, 404 Not Found, 500 Internal Server Error
- **Headers**: Metadata about the request/response
- **Body**: The actual data being sent
- **JSON**: JavaScript Object Notation for data exchange
- **REST**: Representational State Transfer architecture
