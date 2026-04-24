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
export declare class TransactionService {
    private readonly supabaseService;
    private readonly logger;
    private readonly transactionsTable;
    private readonly transactionItemsTable;
    private readonly pickupItemsTable;
    private readonly pickupRequestsTable;
    private readonly assignmentsTable;
    private readonly couriersTable;
    private readonly collectorPricesTable;
    constructor(supabaseService: SupabaseService);
    confirm(confirmTransactionDto: ConfirmTransactionDto): Promise<TransactionWithItems>;
    findById(id: string): Promise<TransactionWithItems>;
    findBySellerId(sellerId: string): Promise<TransactionWithItems[]>;
    findByCollectorId(collectorId: string): Promise<TransactionWithItems[]>;
}
