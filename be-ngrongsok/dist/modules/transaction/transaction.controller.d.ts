import { TransactionService } from './transaction.service';
import { ConfirmTransactionDto } from './dto/confirm-transaction.dto';
export declare class TransactionController {
    private readonly transactionService;
    constructor(transactionService: TransactionService);
    confirm(confirmTransactionDto: ConfirmTransactionDto): Promise<import("./transaction.service").TransactionWithItems>;
    findById(id: string): Promise<import("./transaction.service").TransactionWithItems>;
    findBySellerId(sellerId: string, collectorId: string): Promise<import("./transaction.service").TransactionWithItems[]>;
}
