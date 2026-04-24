You are a senior backend engineer.

Help me build a production-ready backend using NestJS connected to Supabase (PostgreSQL).

## Context

I am building a scrap marketplace/logistics platform with roles:

* superadmin
* seller
* collector
* courier
* factory

Core features already exist in database (Supabase):

* users
* collectors
* couriers
* pickup_requests
* pickup_items
* assignments
* scrap_types
* collector_prices

There is also a PostgreSQL trigger that automatically assigns the nearest courier when a pickup_request is created.

## Goal

Create a clean, scalable NestJS backend with best practices.

---

## 1. Project Setup

* Initialize NestJS project
* Use TypeScript
* Install necessary dependencies:

  * @nestjs/config
  * @supabase/supabase-js
  * class-validator
  * class-transformer

---

## 2. Folder Structure (Clean Architecture)

Use this structure:

src/
modules/
user/
pickup/
assignment/
common/
dto/
services/
utils/
config/
supabase/

Explain each folder briefly.

---

## 3. Supabase Integration

* Create a reusable Supabase client service

* Use environment variables:

  * SUPABASE_URL
  * SUPABASE_KEY

* Show how to inject and use it inside services

---

## 4. Modules Implementation

### User Module

* get all users
* get user by id

### Pickup Module

* create pickup request
* get pickup list by seller
* get all pickups (admin)

IMPORTANT:
When creating pickup, send:

* seller_id
* lat
* lng
* address

Convert lat/lng into PostGIS format:
POINT(lng lat)

---

### Assignment Module

* get assignments by courier_id
* include pickup details (join query)

---

## 5. DTO & Validation

Use class-validator:

* CreatePickupDto
* Validate:

  * seller_id (uuid)
  * lat/lng (number)
  * address (string)

---

## 6. Service Layer

* Separate controller and business logic
* Use async/await
* Handle errors properly

---

## 7. Reusable Function

Create utility function:

* convertLatLngToPoint(lat, lng)

---

## 8. Example API

Provide example endpoints:

POST /pickup
GET /pickup?seller_id=xxx
GET /assignments?courier_id=xxx

---

## 9. Code Style

* Use clean, readable code
* Follow NestJS best practices
* Avoid unnecessary complexity

---

## 10. Bonus (Optional)

* Add basic logging
* Add simple error handling wrapper

---

Output format:

* Step-by-step explanation
* Then provide full code snippets for each part
