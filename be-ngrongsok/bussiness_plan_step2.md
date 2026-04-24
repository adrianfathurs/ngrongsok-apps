You are a senior backend engineer.

Help me implement a feature in NestJS to fetch collector price lists from Supabase.

---

## Context

I already have a NestJS backend connected to Supabase.

Database table:

collector_prices:

* id (uuid)
* collector_id (uuid)
* scrap_type_id (uuid)
* price_per_unit (numeric)
* updated_at (timestamp)

scrap_types:

* id (uuid)
* name (text)
* unit (text)

Goal:
I want to build an API that returns collector prices along with scrap type details.

---

## Requirements

### 1. Create a new module:

collector-price

Structure:

* collector-price.controller.ts
* collector-price.service.ts
* dto/

---

### 2. Endpoint

GET /collector-prices

Query params:

* collector_id (optional)

---

### 3. Response Format

Return joined data:

[
{
"collector_id": "uuid",
"scrap_type": {
"id": "uuid",
"name": "Plastik",
"unit": "kg"
},
"price_per_unit": 3000,
"updated_at": "timestamp"
}
]

---

### 4. Supabase Query

* Join collector_prices with scrap_types
* If collector_id provided → filter
* If not → return all

---

### 5. Service Layer

* Use Supabase client
* Handle errors properly
* Return clean mapped response (not raw DB)

---

### 6. Controller

* Handle query params
* Validate collector_id (optional UUID)

---

### 7. DTO

Create query DTO:
GetCollectorPricesDto

Validate:

* collector_id optional
* must be UUID if provided

---

### 8. Code Quality

* Use async/await
* Clean code
* Separation of concerns
* Follow NestJS best practices

---

### 9. Output

Provide:

1. Module structure
2. DTO code
3. Service code
4. Controller code
5. Example response

### Structure table existing
SCRAP_TYPES {
  uuid id PK
  string name
  string unit
}

COLLECTOR_PRICES {
  uuid id PK
  uuid collector_id FK
  uuid scrap_type_id FK
  float price_per_unit
  timestamp updated_at
}