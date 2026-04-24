You are a senior backend engineer.

Help me build a Transaction Module in NestJS integrated with Supabase.

---

## Context

I am building a scrap marketplace system.

Existing modules:

* user
* pickup
* assignment
* collector-price

Database tables already exist:

* transactions
* transaction_items
* pickup_requests
* pickup_items
* collector_prices
* assignments
* couriers

---

## Goal

Create a Transaction Module that:

1. Confirms a pickup
2. Calculates total transaction based on actual_weight and collector_prices
3. Stores data into:

   * transactions
   * transaction_items

---

## Requirements

### 1. Create module:

transaction

Structure:

* transaction.controller.ts
* transaction.service.ts
* dto/

---

### 2. Endpoint

POST /transactions/confirm

Body:
{
"pickup_request_id": "uuid"
}

---

### 3. Business Logic

Inside service:

STEP 1:

* Get pickup_items by pickup_request_id
* Validate:

  * must exist
  * actual_weight must not be null

STEP 2:

* Get collector_id from assignment:
  join assignments → couriers → collector_id

STEP 3:

* Get seller_id from pickup_requests

STEP 4:

* Get collector_prices by:
  collector_id + scrap_type_id

STEP 5:

* Calculate:
  subtotal = actual_weight * price_per_unit

STEP 6:

* Insert into transactions:

  * pickup_request_id
  * collector_id
  * seller_id
  * total_price = 0
  * status = "confirmed"

STEP 7:

* Insert into transaction_items:

  * transaction_id
  * scrap_type_id
  * weight
  * price_per_unit
  * subtotal

STEP 8:

* Update total_price:
  sum(transaction_items.subtotal)

---

### 4. Error Handling

* Throw error if:

  * pickup_items empty
  * actual_weight null
  * collector_price not found

---

### 5. DTO

Create ConfirmTransactionDto:

* pickup_request_id (required, UUID)

---

### 6. Code Quality

* Use async/await
* Clean service layer
* Proper error handling
* Separation of concerns

---

### 7. Output

Provide:

1. DTO code
2. Service code (FULL logic)
3. Controller code
4. Example response

---

### 8. Bonus (optional)

* Prevent duplicate transaction for same pickup_request_id
* Use transaction (atomic operation)
