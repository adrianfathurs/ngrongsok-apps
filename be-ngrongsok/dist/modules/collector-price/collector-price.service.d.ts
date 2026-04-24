import { SupabaseService } from '../../supabase/supabase.service';
export interface ScrapType {
    id: string;
    name: string;
    unit: string;
}
export interface CollectorPrice {
    id: string;
    collector_id: string;
    scrap_type_id: string;
    price_per_unit: number;
    updated_at: string;
}
export interface CollectorPriceWithScrapType {
    collector_id: string;
    scrap_type: ScrapType;
    price_per_unit: number;
    updated_at: string;
}
export declare class CollectorPriceService {
    private readonly supabaseService;
    private readonly logger;
    private readonly tableName;
    private readonly scrapTypesTableName;
    constructor(supabaseService: SupabaseService);
    findAll(collectorId?: string): Promise<CollectorPriceWithScrapType[]>;
    findById(id: string): Promise<CollectorPriceWithScrapType>;
    findByScrapTypeId(scrapTypeId: string): Promise<CollectorPriceWithScrapType[]>;
}
