"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var TransactionService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionService = void 0;
const common_1 = require("@nestjs/common");
const supabase_service_1 = require("../../supabase/supabase.service");
let TransactionService = TransactionService_1 = class TransactionService {
    supabaseService;
    logger = new common_1.Logger(TransactionService_1.name);
    transactionsTable = 'transactions';
    transactionItemsTable = 'transaction_items';
    pickupItemsTable = 'pickup_items';
    pickupRequestsTable = 'pickup_requests';
    assignmentsTable = 'assignments';
    couriersTable = 'couriers';
    collectorPricesTable = 'collector_prices';
    constructor(supabaseService) {
        this.supabaseService = supabaseService;
    }
    async confirm(confirmTransactionDto) {
        const { pickup_request_id } = confirmTransactionDto;
        try {
            const { data: pickupItems, error: pickupItemsError } = await this.supabaseService
                .from(this.pickupItemsTable)
                .select('*')
                .eq('pickup_request_id', pickup_request_id);
            if (pickupItemsError) {
                this.logger.error(`Error fetching pickup items: ${pickupItemsError.message}`);
                throw new common_1.BadRequestException(`Failed to fetch pickup items: ${pickupItemsError.message}`);
            }
            if (!pickupItems || pickupItems.length === 0) {
                throw new common_1.BadRequestException('No pickup items found for this pickup request');
            }
            const itemsWithNullWeight = pickupItems.filter(item => item.actual_weight === null || item.actual_weight === undefined);
            if (itemsWithNullWeight.length > 0) {
                throw new common_1.BadRequestException('All pickup items must have actual_weight set before confirming transaction');
            }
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
                throw new common_1.BadRequestException(`Failed to fetch assignment: ${assignmentError.message}`);
            }
            if (!assignments) {
                throw new common_1.BadRequestException('No assignment found for this pickup request');
            }
            const courierData = Array.isArray(assignments.courier) ? assignments.courier[0] : assignments.courier;
            const collector_id = courierData?.collector_id;
            if (!collector_id) {
                throw new common_1.BadRequestException('Collector not found for this pickup request');
            }
            const { data: pickupRequest, error: pickupRequestError } = await this.supabaseService
                .from(this.pickupRequestsTable)
                .select('seller_id')
                .eq('id', pickup_request_id)
                .single();
            if (pickupRequestError) {
                this.logger.error(`Error fetching pickup request: ${pickupRequestError.message}`);
                throw new common_1.BadRequestException(`Failed to fetch pickup request: ${pickupRequestError.message}`);
            }
            if (!pickupRequest) {
                throw new common_1.BadRequestException('Pickup request not found');
            }
            const seller_id = pickupRequest.seller_id;
            const { data: existingTransaction } = await this.supabaseService
                .from(this.transactionsTable)
                .select('id')
                .eq('pickup_request_id', pickup_request_id)
                .single();
            if (existingTransaction) {
                throw new common_1.BadRequestException('Transaction already exists for this pickup request');
            }
            const scrapTypeIds = pickupItems.map(item => item.scrap_type_id);
            const { data: collectorPrices, error: pricesError } = await this.supabaseService
                .from(this.collectorPricesTable)
                .select('*')
                .eq('collector_id', collector_id)
                .in('scrap_type_id', scrapTypeIds);
            if (pricesError) {
                this.logger.error(`Error fetching collector prices: ${pricesError.message}`);
                throw new common_1.BadRequestException(`Failed to fetch collector prices: ${pricesError.message}`);
            }
            if (!collectorPrices || collectorPrices.length === 0) {
                throw new common_1.BadRequestException('No collector prices found for this collector');
            }
            const priceMap = new Map();
            collectorPrices.forEach(price => {
                priceMap.set(price.scrap_type_id, price.price_per_unit);
            });
            const itemsWithSubtotal = pickupItems.map(item => {
                const pricePerUnit = priceMap.get(item.scrap_type_id);
                if (!pricePerUnit) {
                    throw new common_1.BadRequestException(`Collector price not found for scrap type: ${item.scrap_type_id}`);
                }
                const subtotal = item.actual_weight * pricePerUnit;
                return {
                    scrap_type_id: item.scrap_type_id,
                    weight: item.actual_weight,
                    price_per_unit: pricePerUnit,
                    subtotal,
                };
            });
            const total_price = itemsWithSubtotal.reduce((sum, item) => sum + item.subtotal, 0);
            const { data: transaction, error: transactionError } = await this.supabaseService
                .from(this.transactionsTable)
                .insert({
                pickup_request_id,
                collector_id,
                seller_id,
                total_price: 0,
                status: 'confirmed',
            })
                .select()
                .single();
            if (transactionError) {
                this.logger.error(`Error creating transaction: ${transactionError.message}`);
                throw new common_1.BadRequestException(`Failed to create transaction: ${transactionError.message}`);
            }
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
                throw new common_1.BadRequestException(`Failed to create transaction items: ${itemsError.message}`);
            }
            const { data: updatedTransaction, error: updateError } = await this.supabaseService
                .from(this.transactionsTable)
                .update({ total_price })
                .eq('id', transaction.id)
                .select()
                .single();
            if (updateError) {
                this.logger.error(`Error updating transaction total: ${updateError.message}`);
                throw new common_1.BadRequestException(`Failed to update transaction total: ${updateError.message}`);
            }
            this.logger.log(`Transaction created successfully: ${updatedTransaction.id}`);
            return {
                ...updatedTransaction,
                items: insertedItems,
            };
        }
        catch (error) {
            this.logger.error(`Failed to confirm transaction: ${error.message}`);
            throw error;
        }
    }
    async findById(id) {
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
                throw new common_1.BadRequestException('Transaction not found');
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
        }
        catch (error) {
            this.logger.error(`Failed to fetch transaction ${id}: ${error.message}`);
            throw error;
        }
    }
    async findBySellerId(sellerId) {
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
            const itemsMap = new Map();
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
        }
        catch (error) {
            this.logger.error(`Failed to fetch transactions for seller ${sellerId}: ${error.message}`);
            throw error;
        }
    }
    async findByCollectorId(collectorId) {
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
            const itemsMap = new Map();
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
        }
        catch (error) {
            this.logger.error(`Failed to fetch transactions for collector ${collectorId}: ${error.message}`);
            throw error;
        }
    }
};
exports.TransactionService = TransactionService;
exports.TransactionService = TransactionService = TransactionService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [supabase_service_1.SupabaseService])
], TransactionService);
//# sourceMappingURL=transaction.service.js.map