# Authentication & Authorization Examples

This file shows how to use the authentication and authorization system in your controllers.

## Import Required Decorators and Guards

```typescript
import { UseGuards } from '@nestjs/common';
import { AuthGuard, RolesGuard, Roles, GetUser } from '../auth';
```

---

## Example 1: Protected Endpoint (Authentication Required)

Only authenticated users can access this endpoint:

```typescript
import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard, GetUser } from '../auth';

@Controller('pickup')
export class PickupController {
  @Post()
  @UseGuards(AuthGuard)
  async create(@GetUser() user: any) {
    // user object is available here
    console.log('Creating pickup for user:', user.id);

    // Only authenticated users can create pickup
    return { message: 'Pickup created', userId: user.id };
  }
}
```

---

## Example 2: Role-Based Access Control

Only specific roles can access this endpoint:

```typescript
import { Controller, Post, UseGuards } from '@nestjs/common';
import { AuthGuard, RolesGuard, Roles } from '../auth';

@Controller('pickup')
export class PickupController {
  /**
   * Only SELLER can create pickup requests
   */
  @Post()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('seller')
  async create(@GetUser() user: any) {
    return { message: 'Pickup created', userId: user.id };
  }
}
```

---

## Example 3: Multiple Roles Allowed

Multiple roles can access this endpoint:

```typescript
import { Controller, Patch, UseGuards } from '@nestjs/common';
import { AuthGuard, RolesGuard, Roles, GetUser } from '../auth';

@Controller('pickup')
export class PickupController {
  /**
   * Only COURIER or FACTORY can update pickup items
   */
  @Patch(':id/items')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('courier', 'factory')
  async updateItems(
    @Param('id') id: string,
    @Body() updateDto: any,
    @GetUser() user: any,
  ) {
    return { message: 'Items updated', updatedBy: user.id };
  }
}
```

---

## Example 4: Accessing User Properties

You can access specific user properties:

```typescript
import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard, GetUser } from '../auth';

@Controller('users')
export class UserController {
  /**
   * Get current user profile
   */
  @Get('me')
  @UseGuards(AuthGuard)
  async getProfile(@GetUser() user: any) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
  }

  /**
   * Get current user's ID only
   */
  @Get('me/id')
  @UseGuards(AuthGuard)
  async getMyId(@GetUser('id') userId: string) {
    return { userId };
  }
}
```

---

## Example 5: Transaction Module with Role-Based Access

```typescript
import { Controller, Post, Get, UseGuards } from '@nestjs/common';
import { AuthGuard, RolesGuard, Roles, GetUser } from '../auth';

@Controller('transactions')
export class TransactionController {
  /**
   * Only COLLECTOR can confirm transactions
   */
  @Post('confirm')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('collector')
  async confirm(@Body() dto: any, @GetUser() user: any) {
    // Transaction confirmation logic
    return { message: 'Transaction confirmed', collectorId: user.id };
  }

  /**
   * SELLER can view their own transactions
   */
  @Get('my-transactions')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('seller')
  async getMyTransactions(@GetUser() user: any) {
    // Get transactions for this seller
    return { transactions: [], sellerId: user.id };
  }

  /**
   * COLLECTOR can view all their transactions
   */
  @Get('collector')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('collector')
  async getCollectorTransactions(@GetUser() user: any) {
    // Get all transactions for this collector
    return { transactions: [], collectorId: user.id };
  }
}
```

---

## Example 6: Public vs Protected Endpoints

You can have both public and protected endpoints in the same controller:

```typescript
import { Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthGuard, RolesGuard, Roles } from '../auth';

@Controller('users')
export class UserController {
  /**
   * Public endpoint - No authentication required
   */
  @Get('public')
  async getPublicInfo() {
    return { message: 'This is public info' };
  }

  /**
   * Protected endpoint - Authentication required
   */
  @Get('protected')
  @UseGuards(AuthGuard)
  async getProtectedInfo(@GetUser() user: any) {
    return { message: 'This is protected info', userId: user.id };
  }

  /**
   * Admin only - Authentication + specific role required
   */
  @Get('admin')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('superadmin')
  async getAdminInfo(@GetUser() user: any) {
    return { message: 'This is admin info', adminId: user.id };
  }
}
```

---

## Role Definitions

Available roles in the system:

| Role | Description |
|------|-------------|
| `superadmin` | Full system access |
| `seller` | Can create pickup requests |
| `collector` | Can manage prices and confirm transactions |
| `courier` | Can update pickup items and manage assignments |
| `factory` | Can process collected scraps |

---

## Error Responses

### 401 Unauthorized (No token or invalid token)
```json
{
  "success": false,
  "statusCode": 401,
  "message": "Authorization header is missing"
}
```

### 403 Forbidden (Valid token but insufficient permissions)
```json
{
  "success": false,
  "statusCode": 403,
  "message": "Access denied. Required roles: seller, collector. Your role: courier"
}
```

---

## Environment Variables

Add these to your `.env` file:

```env
# Supabase Configuration
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-anon-key-here
SUPABASE_SERVICE_KEY=your-service-role-key-here

# Application Configuration
PORT=3000
NODE_ENV=development
```

**Important:** Use `SUPABASE_SERVICE_KEY` (not `SUPABASE_ANON_KEY`) for authentication guards. This allows bypassing RLS policies to verify users.
