erDiagram

USERS {
  uuid id PK
  string name
  string email
  string phone
  string role
  timestamp created_at
}

COLLECTORS {
  uuid id PK
  uuid user_id FK
  string name
  float base_lat
  float base_lng
  float coverage_radius_km
  boolean is_active
}

COURIERS {
  uuid id PK
  uuid user_id FK
  uuid collector_id FK
  float current_lat
  float current_lng
  string status
}

FACTORIES {
  uuid id PK
  uuid user_id FK
  string name
  float lat
  float lng
}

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

PICKUP_REQUESTS {
  uuid id PK
  uuid seller_id FK
  float lat
  float lng
  string address
  string status
  timestamp scheduled_at
  timestamp created_at
}

PICKUP_ITEMS {
  uuid id PK
  uuid pickup_request_id FK
  uuid scrap_type_id FK
  float estimated_weight
  float actual_weight
}

ASSIGNMENTS {
  uuid id PK
  uuid pickup_request_id FK
  uuid courier_id FK
  timestamp assigned_at
  timestamp picked_at
  timestamp completed_at
}

ROUTES {
  uuid id PK
  uuid courier_id FK
  date date
  float total_distance
  float total_duration
}

ROUTE_STOPS {
  uuid id PK
  uuid route_id FK
  uuid pickup_request_id FK
  int stop_order
  timestamp estimated_arrival
}

FACTORY_ORDERS {
  uuid id PK
  uuid collector_id FK
  uuid factory_id FK
  string status
  float total_weight
  timestamp created_at
}

FACTORY_ORDER_ITEMS {
  uuid id PK
  uuid factory_order_id FK
  uuid scrap_type_id FK
  float weight
  float price
}

USERS ||--o{ COLLECTORS : has
USERS ||--o{ COURIERS : has
USERS ||--o{ FACTORIES : has
USERS ||--o{ PICKUP_REQUESTS : creates

COLLECTORS ||--o{ COURIERS : manages
COLLECTORS ||--o{ COLLECTOR_PRICES : sets
COLLECTORS ||--o{ FACTORY_ORDERS : sends

SCRAP_TYPES ||--o{ COLLECTOR_PRICES : priced
SCRAP_TYPES ||--o{ PICKUP_ITEMS : used_in
SCRAP_TYPES ||--o{ FACTORY_ORDER_ITEMS : included

PICKUP_REQUESTS ||--o{ PICKUP_ITEMS : contains
PICKUP_REQUESTS ||--o{ ASSIGNMENTS : assigned_to

COURIERS ||--o{ ASSIGNMENTS : handles
COURIERS ||--o{ ROUTES : has

ROUTES ||--o{ ROUTE_STOPS : consists_of
ROUTE_STOPS }o--|| PICKUP_REQUESTS : stop_for

FACTORIES ||--o{ FACTORY_ORDERS : receives
FACTORY_ORDERS ||--o{ FACTORY_ORDER_ITEMS : contains