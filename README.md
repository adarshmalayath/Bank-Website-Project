# Bank Website Project

Full-stack online banking sample application with:
- `bank-portal-verified`: React frontend
- `bank-project-backend`: Spring Boot microservices backend

## Public Frontend (GitHub Pages)

The frontend is published to:
- `https://adarshmalayath.github.io/Bank-Website-Project/`

Note: GitHub Pages hosts only static frontend assets. Backend APIs are not hosted on GitHub Pages, so dynamic features still require the backend services.

## Project Structure

```text
Bank-Website-Sample/
├── bank-portal-verified/      # React app (UI)
└── bank-project-backend/      # Java microservices
    ├── discovery-server       # Eureka service registry (port 8761)
    ├── api-gateway            # API gateway (port 8080)
    ├── user-microservice      # User/account APIs (port 8100)
    ├── transaction-microservices # Transactions/beneficiaries (port 8200)
    ├── admin-microservice     # Admin APIs (port 8300)
    └── notification-microservice # Email notifications (port 8888)
```

## Tech Stack

- Frontend: React 18, React Router, Bootstrap, Axios
- Backend: Java (Spring Boot), Spring Cloud Gateway, Eureka
- Database: MySQL (`bank_portal`)

## Prerequisites

- Node.js 16+ and npm
- Java 17 (recommended)
- Maven 3.8+
- MySQL 8+

## Local Setup

### 1) Database

Create the database used by services:

```bash
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS bank_portal;"
```

Default backend config expects:
- DB URL: `jdbc:mysql://localhost:3306/bank_portal`
- DB user: `adarsh`
- DB password: `adarsh123@`

Update credentials in these files if needed:
- `bank-project-backend/user-microservice/src/main/resources/application.properties`
- `bank-project-backend/transaction-microservices/src/main/resources/application.properties`
- `bank-project-backend/admin-microservice/src/main/resources/application.properties`

### 2) Start Backend Services (order matters)

Run each service in a separate terminal:

```bash
# 1. Eureka
cd bank-project-backend/discovery-server
./mvnw spring-boot:run
```

```bash
# 2. API Gateway
cd bank-project-backend/api-gateway
mvn spring-boot:run
```

```bash
# 3. User service
cd bank-project-backend/user-microservice
./mvnw spring-boot:run
```

```bash
# 4. Transaction service
cd bank-project-backend/transaction-microservices
./mvnw spring-boot:run
```

```bash
# 5. Admin service
cd bank-project-backend/admin-microservice
mvn spring-boot:run
```

```bash
# 6. Notification service
cd bank-project-backend/notification-microservice
./mvnw spring-boot:run
```

Quick checks:
- Eureka dashboard: `http://localhost:8761`
- Gateway health path root: `http://localhost:8080`

### 3) Start Frontend

```bash
cd bank-portal-verified
npm install
npm start
```

Open: `http://localhost:3000`

The frontend is configured to call the backend via gateway at `http://localhost:8080`.

## Notes

- CORS in gateway currently allows `http://localhost:3000`.
- Notification service currently has SMTP credentials in `application.properties`. Move secrets to environment variables before sharing or deploying.
- This repository is intended for local development and learning.

## License

No license file is currently defined.
