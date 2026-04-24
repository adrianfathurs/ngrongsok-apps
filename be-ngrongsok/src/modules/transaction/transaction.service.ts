import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import { SupabaseService } from '../../supabase/supabase.service';
import { ConfirmTransactionDto } from './dto/confirm-transaction.dto';

export interface PickupItem {
  id: string;
  pickup_request_id: string;
  scrap_type_id: string;
  actual_weight: number;
}

export interface TransactionItem {
  transaction_id: string;
  scrap_type_id: string;
  weight: number;
  price_per_unit: number;
  subtotal: number;
}

export interface Transaction {
  id: string;
  pickup_request_id: string;
  collector_id: string;
  seller_id: string;
  total_price: number;
  status: string;
  created_at: string;
}

export interface TransactionWithItems extends Transaction {
  items: TransactionItem[];
}

@Injectable()
export class TransactionService {
  private readonly logger = new Logger(TransactionService.name);
  private readonly transactionsTable = 'transactions';
  private readonly transactionItemsTable = 'transaction_items';
  private readonly pickupItemsTable = 'pickup_items';
  private readonly pickupRequestsTable = 'pickup_requests';
  private readonly assignmentsTable = 'assignments';
  private readonly couriersTable = 'couriers';
  private readonly collectorPricesTable = 'collector_prices';

  constructor(private readonly supabaseService: SupabaseService) {}

  /**
   * Confirm a pickup and create a transaction
   * This method implements the complete business logic for transaction creation
   *
   * @param confirmTransactionDto - DTO containing pickup_request_id
   * @returns Created transaction with items
   */
  async confirm(confirmTransactionDto: ConfirmTransactionDto): Promise<TransactionWithItems> {
    const { pickup_request_id } = confirmTransactionDto;

    try {
      // STEP 1: Get pickup_items by pickup_request_id and validate
      const { data: pickupItems, error: pickupItemsError } = await this.supabaseService
        .from(this.pickupItemsTable)
        .select('*')
        .eq('pickup_request_id', pickup_request_id);

      if (pickupItemsError) {
        this.logger.error(`Error fetching pickup items: ${pickupItemsError.message}`);
        throw new BadRequestException(`Failed to fetch pickup items: ${pickupItemsError.message}`);
      }

      if (!pickupItems || pickupItems.length === 0) {
        throw new BadRequestException('No pickup items found for this pickup request');
      }

      // Validate actual_weight is not null
      const itemsWithNullWeight = pickupItems.filter(item => item.actual_weight === null || item.actual_weight === undefined);
      if (itemsWithNullWeight.length > 0) {
        throw new BadRequestException('All pickup items must have actual_weight set before confirming transaction');
      }

      // STEP 2: Get collector_id from assignment (assignments -> couriers -> collector_id)
      const { data: assignments, error: assignmentError } = await this.supabaseService
        .from(this.assignmentsTable)
        .select(`
          courier_id,
          courier:couriers(
            collector_id
          )
        `)
        .eq('pickup_request_id', pickup_request_id)
        .single();

      if (assignmentError) {
        this.logger.error(`Error fetching assignment: ${assignmentError.message}`);
        throw new BadRequestException(`Failed to fetch assignment: ${assignmentError.message}`);
      }

      if (!assignments) {
        throw new BadRequestException('No assignment found for this pickup request');
      }

      const courierData = Array.isArray(assignments.courier) ? assignments.courier[0] : assignments.courier;
      const collector_id = courierData?.collector_id;

      if (!collector_id) {
        throw new BadRequestException('Collector not found for this pickup request');
      }

      // STEP 3: Get seller_id from pickup_requests
      const { data: pickupRequest, error: pickupRequestError } = await this.supabaseService
        .from(this.pickupRequestsTable)
        .select('seller_id')
        .eq('id', pickup_request_id)
        .single();

      if (pickupRequestError) {
        this.logger.error(`Error fetching pickup request: ${pickupRequestError.message}`);
        throw new BadRequestException(`Failed to fetch pickup request: ${pickupRequestError.message}`);
      }

      if (!pickupRequest) {
        throw new BadRequestException('Pickup request not found');
      }

      const seller_id = pickupRequest.seller_id;

      // Check for duplicate transaction
      const { data: existingTransaction } = await this.supabaseService
        .from(this.transactionsTable)
        .select('id')
        .eq('pickup_request_id', pickup_request_id)
        .single();

      if (existingTransaction) {
        throw new BadRequestException('Transaction already exists for this pickup request');
      }

      // STEP 4 & 5: Get collector_prices and calculate subtotals
      const scrapTypeIds = pickupItems.map(item => item.scrap_type_id);
      const { data: collectorPrices, error: pricesError } = await this.supabaseService
        .from(this.collectorPricesTable)
        .select('*')
        .eq('collector_id', collector_id)
        .in('scrap_type_id', scrapTypeIds);

      if (pricesError) {
        this.logger.error(`Error fetching collector prices: ${pricesError.message}`);
        throw new BadRequestException(`Failed to fetch collector prices: ${pricesError.message}`);
      }

      if (!collectorPrices || collectorPrices.length === 0) {
        throw new BadRequestException('No collector prices found for this collector');
      }

      // Create a map for quick price lookup
      const priceMap = new Map<string, number>();
      collectorPrices.forEach(price => {
        priceMap.set(price.scrap_type_id, price.price_per_unit);
      });

      // Validate all scrap types have prices and calculate subtotals
      const itemsWithSubtotal = pickupItems.map(item => {
        const pricePerUnit = priceMap.get(item.scrap_type_id);
        if (!pricePerUnit) {
          throw new BadRequestException(`Collector price not found for scrap type: ${item.scrap_type_id}`);
        }
        const subtotal = item.actual_weight * pricePerUnit;
        return {
          scrap_type_id: item.scrap_type_id,
          weight: item.actual_weight,
          price_per_unit: pricePerUnit,
          subtotal,
        };
      });

      // Calculate total price
      const total_price = itemsWithSubtotal.reduce((sum, item) => sum + item.subtotal, 0);

      // STEP 6: Insert into transactions table
      const { data: transaction, error: transactionError } = await this.supabaseService
        .from(this.transactionsTable)
        .insert({
          pickup_request_id,
          collector_id,
          seller_id,
          total_price: 0, // Will be updated after items are inserted
          status: 'confirmed',
        })
        .select()
        .single();

      if (transactionError) {
        this.logger.error(`Error creating transaction: ${transactionError.message}`);
        throw new BadRequestException(`Failed to create transaction: ${transactionError.message}`);
      }

      // STEP 7: Insert into transaction_items table
      const transactionItems = itemsWithSubtotal.map(item => ({
        transaction_id: transaction.id,
        scrap_type_id: item.scrap_type_id,
        weight: item.weight,
        price_per_unit: item.price_per_unit,
        subtotal: item.subtotal,
      }));

      const { data: insertedItems, error: itemsError } = await this.supabaseService
        .from(this.transactionItemsTable)
        .insert(transactionItems)
        .select();

      if (itemsError) {
        this.logger.error(`Error creating transaction items: ${itemsError.message}`);
        throw new BadRequestException(`Failed to create transaction items: ${itemsError.message}`);
      }

      // STEP 8: Update total_price in transactions
      const { data: updatedTransaction, error: updateError } = await this.supabaseService
        .from(this.transactionsTable)
        .update({ total_price })
        .eq('id', transaction.id)
        .select()
        .single();

      if (updateError) {
        this.logger.error(`Error updating transaction total: ${updateError.message}`);
        throw new BadRequestException(`Failed to update transaction total: ${updateError.message}`);
      }

      this.logger.log(`Transaction created successfully: ${updatedTransaction.id}`);

      return {
        ...updatedTransaction,
        items: insertedItems,
      };
    } catch (error) {
      this.logger.error(`Failed to confirm transaction: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get transaction by ID with items
   * @param id - Transaction UUID
   * @returns Transaction with items
   */
  async findById(id: string): Promise<TransactionWithItems> {
    try {
      const { data: transaction, error: transactionError } = await this.supabaseService
        .from(this.transactionsTable)
        .select('*')
        .eq('id', id)
        .single();

      if (transactionError) {
        this.logger.error(`Error fetching transaction ${id}: ${transactionError.message}`);
        throw transactionError;
      }

      if (!transaction) {
        throw new BadRequestException('Transaction not found');
      }

      const { data: items, error: itemsError } = await this.supabaseService
        .from(this.transactionItemsTable)
        .select('*')
        .eq('transaction_id', id);

      if (itemsError) {
        this.logger.error(`Error fetching transaction items: ${itemsError.message}`);
        throw itemsError;
      }

      return {
        ...transaction,
        items: items || [],
      };
    } catch (error) {
      this.logger.error(`Failed to fetch transaction ${id}: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get transactions by seller ID
   * @param sellerId - Seller UUID
   * @returns Array of transactions with items
   */
  async findBySellerId(sellerId: string): Promise<TransactionWithItems[]> {
    try {
      const { data: transactions, error: transactionsError } = await this.supabaseService
        .from(this.transactionsTable)
        .select('*')
        .eq('seller_id', sellerId)
        .order('created_at', { ascending: false });

      if (transactionsError) {
        this.logger.error(`Error fetching transactions for seller ${sellerId}: ${transactionsError.message}`);
        throw transactionsError;
      }

      if (!transactions || transactions.length === 0) {
        return [];
      }

      const transactionIds = transactions.map(t => t.id);
      const { data: allItems, error: itemsError } = await this.supabaseService
        .from(this.transactionItemsTable)
        .select('*')
        .in('transaction_id', transactionIds);

      if (itemsError) {
        this.logger.error(`Error fetching transaction items: ${itemsError.message}`);
        throw itemsError;
      }

      const itemsMap = new Map<string, any[]>();
      (allItems || []).forEach(item => {
        if (!itemsMap.has(item.transaction_id)) {
          itemsMap.set(item.transaction_id, []);
        }
        const items = itemsMap.get(item.transaction_id);
        if (items) {
          items.push(item);
        }
      });

      return transactions.map(transaction => ({
        ...transaction,
        items: itemsMap.get(transaction.id) || [],
      }));
    } catch (error) {
      this.logger.error(`Failed to fetch transactions for seller ${sellerId}: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get transactions by collector ID
   * @param collectorId - Collector UUID
   * @returns Array of transactions with items
   */
  async findByCollectorId(collectorId: string): Promise<TransactionWithItems[]> {
    try {
      const { data: transactions, error: transactionsError } = await this.supabaseService
        .from(this.transactionsTable)
        .select('*')
        .eq('collector_id', collectorId)
        .order('created_at', { ascending: false });

      if (transactionsError) {
        this.logger.error(`Error fetching transactions for collector ${collectorId}: ${transactionsError.message}`);
        throw transactionsError;
      }

      if (!transactions || transactions.length === 0) {
        return [];
      }

      const transactionIds = transactions.map(t => t.id);
      const { data: allItems, error: itemsError } = await this.supabaseService
        .from(this.transactionItemsTable)
        .select('*')
        .in('transaction_id', transactionIds);

      if (itemsError) {
        this.logger.error(`Error fetching transaction items: ${itemsError.message}`);
        throw itemsError;
      }

      const itemsMap = new Map<string, any[]>();
      (allItems || []).forEach(item => {
        if (!itemsMap.has(item.transaction_id)) {
          itemsMap.set(item.transaction_id, []);
        }
        const items = itemsMap.get(item.transaction_id);
        if (items) {
          items.push(item);
        }
      });

      return transactions.map(transaction => ({
        ...transaction,
        items: itemsMap.get(transaction.id) || [],
      }));
    } catch (error) {
      this.logger.error(`Failed to fetch transactions for collector ${collectorId}: ${error.message}`);
      throw error;
    }
  }
}
