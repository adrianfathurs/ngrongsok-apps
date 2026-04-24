# API Documentation

## Base URL
```
http://localhost:3000
```

## API Summary

### User Module
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `GET /users?role=xxx` - Get users by role

### Pickup Module
- `POST /pickup` - Create pickup request
- `GET /pickup` - Get all pickups (admin)
- `GET /pickup?seller_id=xxx` - Get pickups by seller
- `GET /pickup/status/:status` - Get pickups by status
- `GET /pickup/:id` - Get pickup by ID

### Assignment Module
- `GET /assignments` - Get all assignments or filter by courier_id
- `GET /assignments/:id` - Get assignment by ID
- `GET /assignments/courier/:id/active` - Get active assignments for courier
- `GET /assignments/courier/:id/completed` - Get completed assignments for courier

### Collector Price Module
- `GET /collector-prices` - Get all collector prices (optional filter by collector_id)
- `GET /collector-prices/:id` - Get collector price by ID
- `GET /collector-prices/scrap-type/:id` - Get collector prices by scrap type

### Transaction Module
- `POST /transactions/confirm` - Confirm pickup and create transaction
- `GET /transactions/:id` - Get transaction by ID with items
- `GET /transactions?seller_id=xxx` - Get transactions by seller ID
- `GET /transactions?collector_id=xxx` - Get transactions by collector ID

---

## Response Format
All responses follow this structure:

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "timestamp": "2026-04-02T00:00:00.000Z"
}
```

### Error Response
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Error message",
  "path": "/api/path",
  "method": "GET",
  "timestamp": "2026-04-02T00:00:00.000Z"
}
```

---

## User Module

### Get All Users
**GET** `/users`

Returns a list of all users in the system.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "John Doe",
      "email": "user@example.com",
      "phone": "+1234567890",
      "role": "seller",
      "created_at": "2026-04-02T00:00:00.000Z"
    }
  ],
  "timestamp": "2026-04-02T00:00:00.000Z"
}
```

### Get User by ID
**GET** `/users/:id`

Returns a specific user by their UUID.

**Parameters:**
- `id` (path) - User UUID

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "John Doe",
    "email": "user@example.com",
    "phone": "+1234567890",
    "role": "seller",
    "created_at": "2026-04-02T00:00:00.000Z"
  },
  "timestamp": "2026-04-02T00:00:00.000Z"
}
```

### Get Users by Role
**GET** `/users?role=xxx`

Returns users filtered by role.

**Parameters:**
- `role` (query) - User role (`superadmin`, `seller`, `collector`, `courier`, `factory`)

**Example Request:**
```
GET /users?role=collector
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "Jane Collector",
      "email": "collector@example.com",
      "phone": "+1234567890",
      "role": "collector",
      "created_at": "2026-04-02T00:00:00.000Z"
    }
  ],
  "timestamp": "2026-04-02T00:00:00.000Z"
}
```

---

## Pickup Module

### Create Pickup Request
**POST** `/pickup`

Creates a new pickup request. The system stores latitude and longitude as separate columns in the database. A database trigger will automatically assign the nearest courier.

**Request Body:**
```json
{
  "seller_id": "uuid",
  "lat": -6.2088,
  "lng": 106.8456,
  "address": "Jl. Example No. 123, Jakarta"
}
```

**Validation Rules:**
- `seller_id` - Required, UUID format
- `lat` - Required, number between -90 and 90
- `lng` - Required, number between -180 and 180
- `address` - Required, string

**Example Request:**
```bash
curl -X POST http://localhost:3000/pickup \
  -H "Content-Type: application/json" \
  -d '{
    "seller_id": "550e8400-e29b-41d4-a716-446655440000",
    "lat": -6.2088,
    "lng": 106.8456,
    "address": "Jl. Sudirman No. 1, Jakarta Pusat"
  }'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "seller_id": "uuid",
    "lat": -6.2088,
    "lng": 106.8456,
    "address": "Jl. Sudirman No. 1, Jakarta Pusat",
    "status": "pending",
    "scheduled_at": null,
    "created_at": "2026-04-02T00:00:00.000Z"
  },
  "timestamp": "2026-04-02T00:00:00.000Z"
}
```

### Get Pickup List by Seller
**GET** `/pickup?seller_id=xxx`

Returns pickup requests for a specific seller.

**Parameters:**
- `seller_id` (query) - Seller UUID

**Example Request:**
```
GET /pickup?seller_id=550e8400-e29b-41d4-a716-446655440000
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "seller_id": "uuid",
      "lat": -6.2088,
      "lng": 106.8456,
      "address": "Jl. Sudirman No. 1, Jakarta Pusat",
      "status": "pending",
      "scheduled_at": null,
      "created_at": "2026-04-02T00:00:00.000Z"
    }
  ],
  "timestamp": "2026-04-02T00:00:00.000Z"
}
```

### Get All Pickups (Admin)
**GET** `/pickup`

Returns all pickup requests in the system (admin access).

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "seller_id": "uuid",
      "lat": -6.2088,
      "lng": 106.8456,
      "address": "Jl. Sudirman No. 1, Jakarta Pusat",
      "status": "assigned",
      "scheduled_at": "2026-04-03T09:00:00.000Z",
      "created_at": "2026-04-02T00:00:00.000Z"
    },
    {
      "id": "uuid-2",
      "seller_id": "uuid-2",
      "lat": -6.1751,
      "lng": 106.8650,
      "address": "Jl. Thamrin No. 1, Jakarta Pusat",
      "status": "pending",
      "scheduled_at": null,
      "created_at": "2026-04-02T01:00:00.000Z"
    }
  ],
  "timestamp": "2026-04-02T00:00:00.000Z"
}
```

### Get Pickup by Status
**GET** `/pickup/status/:status`

Returns pickup requests filtered by status.

**Parameters:**
- `status` (path) - Status filter (`pending`, `assigned`, `in_progress`, `completed`, `cancelled`)

**Example Request:**
```
GET /pickup/status/pending
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "seller_id": "uuid",
      "lat": -6.2088,
      "lng": 106.8456,
      "address": "Jl. Sudirman No. 1, Jakarta Pusat",
      "status": "pending",
      "scheduled_at": null,
      "created_at": "2026-04-02T00:00:00.000Z"
    }
  ],
  "timestamp": "2026-04-02T00:00:00.000Z"
}
```

### Get Pickup by ID
**GET** `/pickup/:id`

Returns a specific pickup request by UUID.

**Parameters:**
- `id` (path) - Pickup request UUID

**Example Request:**
```
GET /pickup/550e8400-e29b-41d4-a716-446655440000
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "seller_id": "uuid",
    "lat": -6.2088,
    "lng": 106.8456,
    "address": "Jl. Sudirman No. 1, Jakarta Pusat",
    "status": "assigned",
    "scheduled_at": "2026-04-03T09:00:00.000Z",
    "created_at": "2026-04-02T00:00:00.000Z"
  },
  "timestamp": "2026-04-02T00:00:00.000Z"
}
```

---

## Assignment Module

### Get Assignments by Courier
**GET** `/assignments?courier_id=xxx`

Returns assignments for a specific courier with pickup details (uses Supabase join query).

**Parameters:**
- `courier_id` (query) - Courier UUID

**Example Request:**
```
GET /assignments?courier_id=550e8400-e29b-41d4-a716-446655440000
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "courier_id": "uuid",
      "pickup_request_id": "uuid",
      "assigned_at": "2026-04-02T08:00:00.000Z",
      "picked_at": null,
      "completed_at": null,
      "pickup_request": {
        "id": "uuid",
        "seller_id": "uuid",
        "lat": -6.2088,
        "lng": 106.8456,
        "address": "Jl. Sudirman No. 1, Jakarta Pusat",
        "status": "assigned",
        "scheduled_at": "2026-04-03T09:00:00.000Z",
        "created_at": "2026-04-02T00:00:00.000Z"
      }
    }
  ],
  "timestamp": "2026-04-02T00:00:00.000Z"
}
```

### Get Active Assignments for Courier
**GET** `/assignments/courier/:courierId/active`

Returns active (not completed) assignments for a courier.

**Parameters:**
- `courierId` (path) - Courier UUID

**Example Request:**
```
GET /assignments/courier/550e8400-e29b-41d4-a716-446655440000/active
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "courier_id": "uuid",
      "pickup_request_id": "uuid",
      "assigned_at": "2026-04-02T08:00:00.000Z",
      "picked_at": "2026-04-02T09:00:00.000Z",
      "completed_at": null,
      "pickup_request": {
        "id": "uuid",
        "seller_id": "uuid",
        "lat": -6.2088,
        "lng": 106.8456,
        "address": "Jl. Sudirman No. 1, Jakarta Pusat",
        "status": "in_progress",
        "scheduled_at": "2026-04-03T09:00:00.000Z",
        "created_at": "2026-04-02T00:00:00.000Z"
      }
    }
  ],
  "timestamp": "2026-04-02T00:00:00.000Z"
}
```

### Get Completed Assignments for Courier
**GET** `/assignments/courier/:courierId/completed`

Returns completed assignments for a courier.

**Parameters:**
- `courierId` (path) - Courier UUID

**Example Request:**
```
GET /assignments/courier/550e8400-e29b-41d4-a716-446655440000/completed
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "courier_id": "uuid",
      "pickup_request_id": "uuid",
      "assigned_at": "2026-04-01T08:00:00.000Z",
      "picked_at": "2026-04-01T09:00:00.000Z",
      "completed_at": "2026-04-01T11:00:00.000Z",
      "pickup_request": {
        "id": "uuid",
        "seller_id": "uuid",
        "lat": -6.2088,
        "lng": 106.8456,
        "address": "Jl. Sudirman No. 1, Jakarta Pusat",
        "status": "completed",
        "scheduled_at": "2026-04-01T09:00:00.000Z",
        "created_at": "2026-04-01T00:00:00.000Z"
      }
    }
  ],
  "timestamp": "2026-04-02T00:00:00.000Z"
}
```

### Get All Assignments (Admin)
**GET** `/assignments`

Returns all assignments in the system with pickup details.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "courier_id": "uuid",
      "pickup_request_id": "uuid",
      "assigned_at": "2026-04-02T08:00:00.000Z",
      "picked_at": null,
      "completed_at": null,
      "pickup_request": {
        "id": "uuid",
        "seller_id": "uuid",
        "lat": -6.2088,
        "lng": 106.8456,
        "address": "Jl. Sudirman No. 1, Jakarta Pusat",
        "status": "assigned",
        "scheduled_at": "2026-04-03T09:00:00.000Z",
        "created_at": "2026-04-02T00:00:00.000Z"
      }
    }
  ],
  "timestamp": "2026-04-02T00:00:00.000Z"
}
```

### Get Assignment by ID
**GET** `/assignments/:id`

Returns a specific assignment by UUID with pickup details.

**Parameters:**
- `id` (path) - Assignment UUID

**Example Request:**
```
GET /assignments/550e8400-e29b-41d4-a716-446655440000
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "courier_id": "uuid",
    "pickup_request_id": "uuid",
    "assigned_at": "2026-04-02T08:00:00.000Z",
    "picked_at": "2026-04-02T09:00:00.000Z",
    "completed_at": "2026-04-02T11:00:00.000Z",
    "pickup_request": {
      "id": "uuid",
      "seller_id": "uuid",
      "lat": -6.2088,
      "lng": 106.8456,
      "address": "Jl. Sudirman No. 1, Jakarta Pusat",
      "status": "completed",
      "scheduled_at": "2026-04-02T09:00:00.000Z",
      "created_at": "2026-04-02T00:00:00.000Z"
    }
  },
  "timestamp": "2026-04-02T00:00:00.000Z"
}
```

---

## Collector Price Module

### Get All Collector Prices
**GET** `/collector-prices`

Returns all collector prices with scrap type details. Can optionally filter by collector ID. Uses Supabase join query to fetch related scrap type information.

**Parameters:**
- `collector_id` (query, optional) - Collector UUID to filter by

**Example Request:**
```
GET /collector-prices
```
or with filter:
```
GET /collector-prices?collector_id=550e8400-e29b-41d4-a716-446655440000
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "collector_id": "uuid",
      "scrap_type": {
        "id": "uuid",
        "name": "Plastik",
        "unit": "kg"
      },
      "price_per_unit": 3000,
      "updated_at": "2026-04-02T00:00:00.000Z"
    },
    {
      "collector_id": "uuid",
      "scrap_type": {
        "id": "uuid-2",
        "name": "Kertas",
        "unit": "kg"
      },
      "price_per_unit": 2500,
      "updated_at": "2026-04-02T01:00:00.000Z"
    },
    {
      "collector_id": "uuid",
      "scrap_type": {
        "id": "uuid-3",
        "name": "Logam",
        "unit": "kg"
      },
      "price_per_unit": 5000,
      "updated_at": "2026-04-02T02:00:00.000Z"
    }
  ],
  "timestamp": "2026-04-02T00:00:00.000Z"
}
```

### Get Collector Price by ID
**GET** `/collector-prices/:id`

Returns a specific collector price by UUID with scrap type details.

**Parameters:**
- `id` (path) - Collector price UUID

**Example Request:**
```
GET /collector-prices/550e8400-e29b-41d4-a716-446655440000
```

**Response:**
```json
{
  "success": true,
  "data": {
    "collector_id": "uuid",
    "scrap_type": {
      "id": "uuid",
      "name": "Plastik",
      "unit": "kg"
    },
    "price_per_unit": 3000,
    "updated_at": "2026-04-02T00:00:00.000Z"
  },
  "timestamp": "2026-04-02T00:00:00.000Z"
}
```

### Get Collector Prices by Scrap Type
**GET** `/collector-prices/scrap-type/:scrapTypeId`

Returns all collector prices for a specific scrap type. Useful for comparing prices across different collectors for the same scrap type.

**Parameters:**
- `scrapTypeId` (path) - Scrap type UUID

**Example Request:**
```
GET /collector-prices/scrap-type/550e8400-e29b-41d4-a716-446655440000
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "collector_id": "uuid-1",
      "scrap_type": {
        "id": "uuid",
        "name": "Plastik",
        "unit": "kg"
      },
      "price_per_unit": 3000,
      "updated_at": "2026-04-02T00:00:00.000Z"
    },
    {
      "collector_id": "uuid-2",
      "scrap_type": {
        "id": "uuid",
        "name": "Plastik",
        "unit": "kg"
      },
      "price_per_unit": 3200,
      "updated_at": "2026-04-02T01:00:00.000Z"
    },
    {
      "collector_id": "uuid-3",
      "scrap_type": {
        "id": "uuid",
        "name": "Plastik",
        "unit": "kg"
      },
      "price_per_unit": 2800,
      "updated_at": "2026-04-02T02:00:00.000Z"
    }
  ],
  "timestamp": "2026-04-02T00:00:00.000Z"
}
```

**Validation Rules:**
- `collector_id` query parameter must be a valid UUID format if provided
- All UUIDs are validated using class-validator

---

## Transaction Module

### Confirm Transaction
**POST** `/transactions/confirm`

Confirms a pickup request and creates a transaction with calculated pricing based on actual weights and collector prices.

**Request Body:**
```json
{
  "pickup_request_id": "uuid"
}
```

**Validation Rules:**
- `pickup_request_id` - Required, UUID format

**Business Logic:**
1. Validates pickup_items exist and actual_weight is not null
2. Retrieves collector_id from assignment (via courier)
3. Retrieves seller_id from pickup_request
4. Gets collector_prices for each scrap type
5. Calculates subtotals (actual_weight × price_per_unit)
6. Creates transaction record
7. Creates transaction_items records
8. Updates total_price (sum of all subtotals)
9. Prevents duplicate transactions for same pickup_request_id

**Example Request:**
```bash
curl -X POST http://localhost:3000/transactions/confirm \
  -H "Content-Type: application/json" \
  -d '{
    "pickup_request_id": "550e8400-e29b-41d4-a716-446655440000"
  }'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid-transaction",
    "pickup_request_id": "uuid-pickup",
    "collector_id": "uuid-collector",
    "seller_id": "uuid-seller",
    "total_price": 150000,
    "status": "confirmed",
    "created_at": "2026-04-04T10:00:00.000Z",
    "items": [
      {
        "id": "uuid-item-1",
        "transaction_id": "uuid-transaction",
        "scrap_type_id": "uuid-scrap-1",
        "weight": 10,
        "price_per_unit": 5000,
        "subtotal": 50000
      },
      {
        "id": "uuid-item-2",
        "transaction_id": "uuid-transaction",
        "scrap_type_id": "uuid-scrap-2",
        "weight": 20,
        "price_per_unit": 5000,
        "subtotal": 100000
      }
    ]
  },
  "timestamp": "2026-04-04T10:00:00.000Z"
}
```

**Error Responses:**
- `400 Bad Request` - No pickup items found
- `400 Bad Request` - actual_weight is null for one or more items
- `400 Bad Request` - Collector price not found for scrap type
- `400 Bad Request` - Transaction already exists for this pickup request

### Get Transaction by ID
**GET** `/transactions/:id`

Returns a specific transaction with all items by UUID.

**Parameters:**
- `id` (path) - Transaction UUID

**Example Request:**
```
GET /transactions/550e8400-e29b-41d4-a716-446655440000
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "pickup_request_id": "uuid",
    "collector_id": "uuid",
    "seller_id": "uuid",
    "total_price": 150000,
    "status": "confirmed",
    "created_at": "2026-04-04T10:00:00.000Z",
    "items": [
      {
        "id": "uuid-item-1",
        "transaction_id": "uuid",
        "scrap_type_id": "uuid-scrap-1",
        "weight": 10,
        "price_per_unit": 5000,
        "subtotal": 50000
      }
    ]
  },
  "timestamp": "2026-04-04T10:00:00.000Z"
}
```

### Get Transactions by Seller
**GET** `/transactions?seller_id=xxx`

Returns all transactions for a specific seller with items.

**Parameters:**
- `seller_id` (query) - Seller UUID

**Example Request:**
```
GET /transactions?seller_id=550e8400-e29b-41d4-a716-446655440000
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "pickup_request_id": "uuid",
      "collector_id": "uuid",
      "seller_id": "uuid",
      "total_price": 150000,
      "status": "confirmed",
      "created_at": "2026-04-04T10:00:00.000Z",
      "items": [
        {
          "id": "uuid-item-1",
          "transaction_id": "uuid",
          "scrap_type_id": "uuid-scrap-1",
          "weight": 10,
          "price_per_unit": 5000,
          "subtotal": 50000
        }
      ]
    }
  ],
  "timestamp": "2026-04-04T10:00:00.000Z"
}
```

### Get Transactions by Collector
**GET** `/transactions?collector_id=xxx`

Returns all transactions for a specific collector with items.

**Parameters:**
- `collector_id` (query) - Collector UUID

**Example Request:**
```
GET /transactions?collector_id=550e8400-e29b-41d4-a716-446655440000
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "pickup_request_id": "uuid",
      "collector_id": "uuid",
      "seller_id": "uuid",
      "total_price": 150000,
      "status": "confirmed",
      "created_at": "2026-04-04T10:00:00.000Z",
      "items": [
        {
          "id": "uuid-item-1",
          "transaction_id": "uuid",
          "scrap_type_id": "uuid-scrap-1",
          "weight": 10,
          "price_per_unit": 5000,
          "subtotal": 50000
        }
      ]
    }
  ],
  "timestamp": "2026-04-04T10:00:00.000Z"
}
```

---

## Environment Variables

Create a `.env` file in the root directory:

```env
# Supabase Configuration
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-anon-key-here

# Application Configuration
PORT=3000
NODE_ENV=development
ALLOWED_ORIGINS=http://localhost:3001,http://localhost:3000
```

---

## Database Schema Reference

### Users Table
```sql
- id: uuid (PK)
- name: string
- email: string
- phone: string
- role: string (superadmin | seller | collector | courier | factory)
- created_at: timestamp
```

### Collectors Table
```sql
- id: uuid (PK)
- user_id: uuid (FK)
- name: string
- base_lat: float
- base_lng: float
- coverage_radius_km: float
- is_active: boolean
```

### Couriers Table
```sql
- id: uuid (PK)
- user_id: uuid (FK)
- collector_id: uuid (FK)
- current_lat: float
- current_lng: float
- status: string
```

### Pickup Requests Table
```sql
- id: uuid (PK)
- seller_id: uuid (FK)
- lat: float
- lng: float
- address: string
- status: string (pending | assigned | in_progress | completed | cancelled)
- scheduled_at: timestamp
- created_at: timestamp
```

### Assignments Table
```sql
- id: uuid (PK)
- pickup_request_id: uuid (FK)
- courier_id: uuid (FK)
- assigned_at: timestamp
- picked_at: timestamp
- completed_at: timestamp
```

### Scrap Types Table
```sql
- id: uuid (PK)
- name: string
- unit: string
```

### Pickup Items Table
```sql
- id: uuid (PK)
- pickup_request_id: uuid (FK)
- scrap_type_id: uuid (FK)
- estimated_weight: float
- actual_weight: float
```

### Collector Prices Table
```sql
- id: uuid (PK)
- collector_id: uuid (FK)
- scrap_type_id: uuid (FK)
- price_per_unit: float
- updated_at: timestamp
```

### Transactions Table
```sql
- id: uuid (PK)
- pickup_request_id: uuid (FK)
- collector_id: uuid (FK)
- seller_id: uuid (FK)
- total_price: float
- status: string
- created_at: timestamp
```

### Transaction Items Table
```sql
- id: uuid (PK)
- transaction_id: uuid (FK)
- scrap_type_id: uuid (FK)
- weight: float
- price_per_unit: float
- subtotal: float
```

---

## Folder Structure

```
src/
├── modules/
│   ├── user/                    # User module
│   │   ├── dto/                 # Data Transfer Objects
│   │   │   └── find-user.dto.ts
│   │   ├── user.controller.ts   # User routes
│   │   ├── user.service.ts      # User business logic
│   │   └── user.module.ts       # User module definition
│   ├── pickup/                  # Pickup module
│   │   ├── dto/
│   │   │   ├── create-pickup.dto.ts
│   │   │   └── find-pickup.dto.ts
│   │   ├── pickup.controller.ts
│   │   ├── pickup.service.ts
│   │   └── pickup.module.ts
│   ├── assignment/              # Assignment module
│   │   ├── dto/
│   │   │   └── find-assignment.dto.ts
│   │   ├── assignment.controller.ts
│   │   ├── assignment.service.ts
│   │   └── assignment.module.ts
│   └── collector-price/         # Collector price module
│       ├── dto/
│       │   └── get-collector-prices.dto.ts
│       ├── collector-price.controller.ts
│       ├── collector-price.service.ts
│       └── collector-price.module.ts
│   └── transaction/             # Transaction module
│       ├── dto/
│       │   └── confirm-transaction.dto.ts
│       ├── transaction.controller.ts
│       ├── transaction.service.ts
│       └── transaction.module.ts
├── common/
│   └── utils/                   # Utility functions
│       ├── geo.utils.ts         # Geo utilities (validation)
│       ├── response.interceptor.ts  # Response formatting
│       └── http-exception.filter.ts # Error handling
├── supabase/                    # Supabase configuration
│   ├── supabase.module.ts
│   └── supabase.service.ts      # Supabase client service
├── config/                      # Configuration files
├── app.module.ts                # Root module
└── main.ts                      # Application entry point
```

---

## Running the Application

### Development Mode
```bash
npm run start
```

### Watch Mode (Auto-reload on changes)
```bash
npm run start:dev
```

### Production Build
```bash
# Build the application
npm run build

# Run production build
npm run start:prod
```

### Testing
```bash
# Run unit tests
npm run test

# Run e2e tests
npm run test:e2e

# Run tests with coverage
npm run test:cov
```

---

## Key Features

1. **Supabase Integration**: Direct integration with Supabase PostgreSQL database
2. **Auto-assignment**: Database trigger automatically assigns nearest courier when pickup is created
3. **Transaction Processing**: Automatic price calculation based on actual weights and collector prices
4. **Duplicate Prevention**: Prevents duplicate transactions for same pickup request
5. **Validation**: Request validation using class-validator and class-transformer
6. **Error Handling**: Centralized error handling with detailed error responses
7. **Logging**: Comprehensive logging for debugging and monitoring
8. **Clean Architecture**: Organized folder structure following NestJS best practices
9. **TypeScript**: Full type safety throughout the application
10. **CORS Enabled**: Configurable CORS for frontend integration
11. **Response Interceptor**: Consistent response format across all endpoints
12. **Global Pipes**: Automatic validation and transformation of request data

---

## Example Usage with cURL

### Create a new pickup request
```bash
curl -X POST http://localhost:3000/pickup \
  -H "Content-Type: application/json" \
  -d '{
    "seller_id": "550e8400-e29b-41d4-a716-446655440000",
    "lat": -6.2088,
    "lng": 106.8456,
    "address": "Jl. Sudirman No. 1, Jakarta Pusat"
  }'
```

### Get pickups by seller
```bash
curl http://localhost:3000/pickup?seller_id=550e8400-e29b-41d4-a716-446655440000
```

### Get active assignments for courier
```bash
curl http://localhost:3000/assignments/courier/550e8400-e29b-41d4-a716-446655440000/active
```

### Get all users
```bash
curl http://localhost:3000/users
```

### Get users by role
```bash
curl http://localhost:3000/users?role=collector
```

### Get all collector prices
```bash
curl http://localhost:3000/collector-prices
```

### Get collector prices by collector ID
```bash
curl http://localhost:3000/collector-prices?collector_id=550e8400-e29b-41d4-a716-446655440000
```

### Get collector prices by scrap type
```bash
curl http://localhost:3000/collector-prices/scrap-type/550e8400-e29b-41d4-a716-446655440000
```

### Confirm transaction
```bash
curl -X POST http://localhost:3000/transactions/confirm \
  -H "Content-Type: application/json" \
  -d '{
    "pickup_request_id": "550e8400-e29b-41d4-a716-446655440000"
  }'
```

### Get transaction by ID
```bash
curl http://localhost:3000/transactions/550e8400-e29b-41d4-a716-446655440000
```

### Get transactions by seller
```bash
curl http://localhost:3000/transactions?seller_id=550e8400-e29b-41d4-a716-446655440000
```

### Get transactions by collector
```bash
curl http://localhost:3000/transactions?collector_id=550e8400-e29b-41d4-a716-446655440000
```

---

## Error Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request - Validation error |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error |

---

## Notes

- All timestamps are in ISO 8601 format (UTC)
- All UUIDs are in standard UUID v4 format
- Lat/Lng coordinates use WGS84 datum
- The database trigger for auto-assigning couriers should be set up separately in Supabase
- Row Level Security (RLS) policies should be configured in Supabase for data security
