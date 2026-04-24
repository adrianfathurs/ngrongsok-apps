import { CollectorPriceService } from './collector-price.service';
import { GetCollectorPricesDto } from './dto/get-collector-prices.dto';
export declare class CollectorPriceController {
    private readonly collectorPriceService;
    constructor(collectorPriceService: CollectorPriceService);
    findAll(query: GetCollectorPricesDto): Promise<import("./collector-price.service").CollectorPriceWithScrapType[]>;
    findById(id: string): Promise<import("./collector-price.service").CollectorPriceWithScrapType>;
    findByScrapTypeId(scrapTypeId: string): Promise<import("./collector-price.service").CollectorPriceWithScrapType[]>;
}
