# Travel Destination Planner

A full-stack travel destination planner application with role-based access control, allowing admins to manage destinations and users to create wishlists of places they want to visit.

## Tech Stack

**Backend:**
- Spring Boot 3.2.0
- Java 17
- PostgreSQL
- Spring Security + JWT Authentication
- Spring Data JPA
- Swagger/OpenAPI 3

**Frontend:**
- Angular 16
- Angular Material
- TypeScript
- RxJS

**External API:**
- REST Countries API (https://restcountries.com/v3.1/all)

## Prerequisites

- Java 17+
- Node.js 18+
- PostgreSQL 12+
- Maven 3.6+

## Setup Instructions

### 1. Database Setup
```sql
CREATE DATABASE travel_planner;
```

### 2. Backend Configuration
Update `backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/travel_planner
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
```

### 3. Run Backend
```bash
cd backend
mvn clean install
mvn spring-boot:run
```
Backend runs on: **http://localhost:8080**

### 4. Run Frontend
```bash
cd frontend
npm install
ng serve
```
Frontend runs on: **http://localhost:4200**

## Default User Accounts

The application automatically creates default accounts on startup:

- **Admin Account**
  - Username: `admin`
  - Password: `admin123`
- **User Account**
  - Username: `user`
  - Password: `user123`

## Features

### Admin Features
- Fetch destinations from REST Countries API
- Add destinations manually or in bulk
- View and manage all destinations
- Delete destinations (individual or all)

### User Features
- Browse destinations with pagination
- Search destinations by name/region
- Add/remove destinations to/from wishlist
- View personal wishlist

### Common Features
- JWT-based authentication
- Role-based access control
- Responsive Material Design UI
- RESTful API with comprehensive documentation

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - Register new user

### Admin (Requires ADMIN role)
- `GET /api/admin/destinations/fetch` - Fetch from external API
- `POST /api/admin/destinations` - Add single destination
- `POST /api/admin/destinations/bulk` - Bulk add destinations
- `DELETE /api/admin/destinations/{id}` - Delete destination
- `DELETE /api/admin/destinations/all` - Delete all destinations

### Destinations (Requires authentication)
- `GET /api/destinations` - Get all destinations (paginated)
- `GET /api/destinations/search` - Search destinations

### Wishlist (Requires authentication)
- `GET /api/wishlist` - Get user's wishlist
- `POST /api/wishlist/{id}` - Add to wishlist
- `DELETE /api/wishlist/{id}` - Remove from wishlist
- `DELETE /api/wishlist/clear` - Clear wishlist

## Frontend Routes

- `/login` - Login page
- `/admin/add` - Admin: Add destinations
- `/admin/approved` - Admin: View destinations
- `/user` - User dashboard with destinations and wishlist

## Documentation

- **Swagger UI**: http://localhost:8080/swagger-ui.html
- **API Docs**: http://localhost:8080/api-docs

## Project Structure

```
├── backend/
│   ├── src/main/java/com/travelplanner/
│   │   ├── config/          # Security & OpenAPI config
│   │   ├── controller/      # REST controllers
│   │   ├── dto/            # Data transfer objects
│   │   ├── entity/         # JPA entities
│   │   ├── repository/     # Data repositories
│   │   ├── security/       # JWT & security components
│   │   └── service/        # Business logic
│   └── src/main/resources/
│       └── application.properties
├── frontend/
│   └── src/app/
│       ├── components/     # Angular components
│       ├── guards/         # Route guards
│       ├── interceptors/   # HTTP interceptors
│       ├── models/         # TypeScript models
│       ├── pipes/          # Custom pipes
│       └── services/       # Angular services
└── README.md
```

## Login Credentials

**Admin Account:**
- Username: `admin`
- Password: `admin123`
