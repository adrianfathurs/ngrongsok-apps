You are a senior backend engineer.

Help me implement authentication in NestJS using Supabase Auth.

---

## Context

I am building a backend using NestJS and Supabase.

Authentication is handled by Supabase (email + password).

I already have a "users" table with:

* id (uuid, same as Supabase auth user id)
* email
* role (seller, collector, courier)

---

## Goal

I want to:

1. Validate Supabase JWT token in NestJS
2. Attach authenticated user to request
3. Implement role-based access control (RBAC)
4. Protect API endpoints using guards

---

## Requirements

### 1. Supabase Client

Create a reusable Supabase client using:

* SUPABASE_URL
* SUPABASE_SERVICE_KEY

---

### 2. Auth Guard

Create AuthGuard that:

* Reads token from header:
  Authorization: Bearer <token>

* Verifies token using Supabase:
  supabase.auth.getUser(token)

* Fetches user data from "users" table using:
  user.id

* Attaches full user object to request:
  request.user = user

* Throws UnauthorizedException if:

  * token missing
  * token invalid
  * user not found in DB

---

### 3. Roles Guard (RBAC)

Create RolesGuard that:

* Accepts allowed roles
* Checks request.user.role
* Throws ForbiddenException if not allowed

---

### 4. Roles Decorator

Create decorator:

@Roles('seller', 'collector', 'courier')

---

### 5. GetUser Decorator

Create decorator:

@GetUser()

To access current user inside controller

---

### 6. Example Usage

Provide examples:

* Only seller can create pickup
* Only courier can update pickup_items
* Only collector can access transactions

---

### 7. Code Structure

Organize files:

auth/
auth.guard.ts
roles.guard.ts
roles.decorator.ts
get-user.decorator.ts
supabase.ts

---

### 8. Error Handling

* Proper UnauthorizedException
* Proper ForbiddenException

---

### 9. Bonus (important)

* Prevent accessing API without token
* Clean and maintainable code
* Use async/await

---

## Output

Provide:

1. Supabase client code
2. AuthGuard code
3. RolesGuard code
4. Roles decorator
5. GetUser decorator
6. Example controller usage

Make sure code is clean, production-ready, and follows NestJS best practices.
