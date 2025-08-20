# CurvvTech Smart Device Management Backend

## Overview
This is the backend for a simplified Smart Device Management Platform where users can register, authenticate, and manage their devices. It supports JWT authentication, device management, log tracking, and aggregated usage statistics.

---

## Table of Contents
1. [Setup Instructions](#setup-instructions)  
2. [Environment Variables](#environment-variables)  
3. [Running the Project](#running-the-project)  
4. [API Documentation](#api-documentation)  
   - [User Management](#user-management)  
   - [Device Management](#device-management)  
   - [Data & Analytics](#data--analytics)  
5. [Assumptions](#assumptions)  
6. [Postman Collection](#postman-collection)  

---

## Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/ynubhav/Curvvtech-assignment.git
```

### 2. Install dependencies

```
npm install
```
## Environment Variables


Make a .env file and Paste Your MongoDb connection string in MONGODB_CONNECTION_STR, Make your JWT_SECRET

```
JWT_SECRET=<your jwt secret here>
MONGODB_CONNECTION_STR=<your connection string here>
MONGO_URI_TEST=<your test connection string here>
PORT=3000
JWT_EXPIRY='1d'
```
## Running the Project

```
cd .\backend\
nodemon server.js
```

The server will run at: http://localhost:3000

---

## API Documentation

### User Management

| Method | Route          | Description                | Auth Required | Body Example                                                                                     |
| ------ | -------------- | -------------------------- | ------------- | ------------------------------------------------------------------------------------------------ |
| POST   | `/auth/signup` | Create a new user          | No            | `{ "name": "John Doe", "email": "jyourmail@gmail.com", "password": "StrongP@ss142", "role": "user" }` |
| POST   | `/auth/login`  | Login and return JWT token | No            | `{ "email": "john@example.com", "password": "StrongP@ss1" }`                                     |
---

### Device Management

| Method | Route                    | Description                        | Auth Required | Body Example                                                            |
| ------ | ------------------------ | ---------------------------------- | ------------- | ----------------------------------------------------------------------- |
| POST   | `/devices`               | Register a new device              | Yes           | `{"name": "Smart Light", "type": "light", "status":"active"}` |
| GET    | `/devices?type= &status=`               | List all devices (optional filter) | Yes           | N/A                                                                     |
| PATCH  | `/devices/:id`           | Update device details              | Yes           | `{ "name": "Smart Light v2","type":"light","status":"active" }`                                          |
| DELETE | `/devices/:id`           | Delete a device                    | Yes           | N/A                                                                     |
| POST   | `/devices/:id/heartbeat` | Update `last_active_at`            | Yes           | `{"status": "active"}`                               |

---
### Data & Analytics

| Method | Route                         | Description                      | Auth Required | Body Example                                                           |
| ------ | ----------------------------- | -------------------------------- | ------------- | ---------------------------------------------------------------------- |
| POST   | `/devices/:id/logs`           | Create a log entry               | Yes           | `{"event": "units_consumed","value": 2.5}` |
| GET    | `/devices/:id/logs?limit=10`  | Fetch recent logs                | Yes           | N/A                                                                    |
| GET    | `/devices/:id/usage?range=24` | Aggregated usage over last X hrs | Yes           | N/A                                                                    |
---

## Assumptions

- All device and log IDs are MongoDB ObjectIds.

- JWT token must be included in Authorization: Bearer <token> header for protected routes.

- Passwords are validated using strong constraints (uppercase, lowercase, number, special char).

- last_active_at is updated via heartbeat or log activity.

---
## Postman Collection


A ready-to-import Postman collection is included in the postman_collection folder.

```
run each request one by one in order (because of their dependency on each other)
```
POSTMAN COLLECTION :  https://shorturl.at/jsAVe

### Testing

```
npm test --test
```

to run all tests make sure the .env file has test URI