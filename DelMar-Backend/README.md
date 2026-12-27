# DelMar Backend — Phase 1
Spring Boot REST API + MySQL.

## Requirements
- Java 21
- Maven 3.9+
- MySQL Server / MySQL Workbench

## Database
In MySQL Workbench run:
```sql
CREATE DATABASE delmar_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```
Defaults: MySQL user `root`, empty password. If yours differs, set `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD` environment variables.

## Start
Open a terminal in this folder and run:
```bash
mvn spring-boot:run
```
API: http://localhost:8080

## Endpoints
- GET `/api/menu`
- GET `/api/menu?all=true`
- GET `/api/menu?category=Seafood`
- GET `/api/menu/{id}`
- POST `/api/menu`
- PUT `/api/menu/{id}`
- DELETE `/api/menu/{id}`
- POST `/api/reservations`
- GET `/api/reservations` (development only; secure with admin login before deployment)
- PATCH `/api/reservations/{id}/status?status=CONFIRMED`

Example menu JSON:
```json
{"name":"Grilled Sea Bass","description":"Fresh sea bass with Mediterranean herbs","price":120.00,"category":"Seafood","imageUrl":"https://example.com/sea-bass.jpg","available":true}
```
Example reservation JSON:
```json
{"customerName":"Test User","email":"test@example.com","phone":"0600000000","guests":3,"reservationDate":"2026-12-01","reservationTime":"19:30:00","notes":"Window table"}
```

This is a development foundation. JWT authentication, customer accounts, order APIs, admin authorization and stronger reservation rules are planned for the next phase. Do not expose development/admin endpoints publicly.
