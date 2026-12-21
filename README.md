# Lunarcana – Celestial Tarot & Moon Coin Shop

Web Design and Programming – Final Project

## Technologies
- **Frontend:** React, Material UI, JavaScript, HTML, CSS (Vite)
- **Backend:** Java 21, Spring Boot, Spring Security (JWT), Spring Data JPA
- **Database:** PostgreSQL

## Folder structure
```
SourceCode/
├── frontend/   React application
├── backend/    Spring Boot application (Controller, Service, Repository, Entity, DTO, Security, Exception)
└── database/   PostgreSQL dump (lunarcana_backup.dump)
```

## How to run

### 1. Database
```bash
createdb lunarcana
pg_restore -d lunarcana SourceCode/database/lunarcana_backup.dump
```
Update the username in `backend/src/main/resources/application.properties` if needed.

### 2. Backend (http://localhost:8080)
```bash
cd SourceCode/backend
./mvnw spring-boot:run
```

### 3. Frontend (http://localhost:5173)
```bash
cd SourceCode/frontend
npm install
cp .env.example .env   # optional: add a Gemini API key for AI tarot readings
npm run dev
```

## Demo accounts
| Role  | Email               | Password  |
|-------|---------------------|-----------|
| Admin | admin@lunarcana.com | admin1234 |
| User  | create one with **Sign Up** |   |

## Main API endpoints
| Method | Endpoint | Access |
|--------|----------|--------|
| POST | /api/auth/register, /api/auth/login | Public |
| GET  | /api/products, /api/products/{id}/questions | Public |
| POST | /api/products/{id}/questions | Logged-in user |
| POST | /api/orders | Logged-in user |
| GET  | /api/orders/my | Logged-in user |
| POST | /api/products | Admin |
| PUT  | /api/products/{id}/stock | Admin |
| GET  | /api/admin/questions | Admin |
| PUT  | /api/admin/questions/{id}/answer | Admin |
| GET  | /api/wallet | Logged-in user |
| POST | /api/readings | Logged-in user |
| GET  | /api/readings/my | Logged-in user |
| GET / PUT | /api/account/profile | Logged-in user |
| PUT  | /api/account/password | Logged-in user |
| POST | /api/account/delete | Logged-in user |

## Privacy (KVKK)
- KVKK privacy notice: http://localhost:5173/privacy
- Sign up requires accepting the notice (acceptance date is stored).
- Birth details are sent to the AI service (Google Gemini) only with explicit consent.
- Card details are validated in the browser only and are never sent to the server.
