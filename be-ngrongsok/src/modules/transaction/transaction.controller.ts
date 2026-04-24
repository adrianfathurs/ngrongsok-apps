import { Controller, Post, Get, Param, Query, Body, UsePipes, ValidationPipe, UseGuards } from '@nestjs/common';
import { TransactionService } from './transaction.service';
import { ConfirmTransactionDto } from './dto/confirm-transaction.dto';
import { AuthGuard, CollectorOnly, RolesGuard } from 'src/auth';

@Controller('transactions')
@UseGuards(AuthGuard, RolesGuard)
export class TransactionController {
  constructor(private readonly transactionService: TransactionService) {}

  /**
   * Confirm a pickup and create transaction
   * POST /transactions/confirm
   * Body: { pickup_request_id }
   *
   * This endpoint:
   * 1. Validates pickup_items and actual_weight
   * 2. Retrieves collector_id from assignment (via courier)
   * 3. Retrieves seller_id from pickup_request
   * 4. Gets collector_prices for the scrap types
   * 5. Calculates subtotals (actual_weight * price_per_unit)
   * 6. Creates transaction record
   * 7. Creates transaction_items records
   * 8. Updates total_price (sum of all subtotals)
   */
  @Post('confirm')
  @UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
  async confirm(@Body() confirmTransactionDto: ConfirmTransactionDto) {
    return await this.transactionService.confirm(confirmTransactionDto);
  }

  /**
   * Get transaction by ID with items
   * GET /transactions/:id
   */
  @CollectorOnly()
  @Get(':id')
  async findById(@Param('id') id: string) {
    return await this.transactionService.findById(id);
  }

  /**
   * Get transactions by seller ID
   * GET /transactions?seller_id=xxx
   */
  @Get()
  async findBySellerId(@Query('seller_id') sellerId: string, @Query('collector_id') collectorId: string) {
    if (sellerId) {
      return await this.transactionService.findBySellerId(sellerId);
    }
    if (collectorId) {
      return await this.transactionService.findByCollectorId(collectorId);
    }
    // If no query params, could return all transactions or require a filter
    throw new Error('Either seller_id or collector_id query parameter is required');
  }
}
