# 01 - Server Basics

A simple demo showing frontend-backend communication with Spring Boot and CORS configuration.

## Project Structure

```
01-server-basics/
├── backend/           # Spring Boot REST API
│   └── src/main/java/com/example/demo/
│       ├── DemoApplication.java
│       └── DemoController.java  # Contains @CrossOrigin for CORS
└── frontend/          # Simple HTML frontend
    └── index.html
```

## Endpoints

- `GET /hello` - Returns a greeting message
- `GET /user-data` - Returns mock user data

## Running the Backend

```bash
cd backend
./mvnw spring-boot:run
# or
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

## Running the Frontend

Open `frontend/index.html` in your browser, or serve it with a simple HTTP server:

```bash
cd frontend
python -m http.server 3000
# or
npx serve -p 3000
```

## CORS Configuration

The `@CrossOrigin(origins = "*")` annotation on `DemoController.java` enables Cross-Origin Resource Sharing, allowing the frontend (running on a different port) to access the backend API.

Without this annotation, browsers would block the frontend requests due to the Same-Origin Policy.
