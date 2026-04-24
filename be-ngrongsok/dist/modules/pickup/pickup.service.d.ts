import { SupabaseService } from '../../supabase/supabase.service';
import { CreatePickupDto } from './dto/create-pickup.dto';
export interface PickupItem {
    scrap_type_id: string;
    quantity: number;
    estimated_weight: number;
}
export interface CreatePickupRequest {
    seller_id: string;
    lat: number;
    lng: number;
    address: string;
    items?: PickupItem[];
}
export interface PickupRequest {
    id: string;
    seller_id: string;
    location: string;
    address: string;
    status: string;
    scheduled_at: string;
    created_at: string;
}
export declare class PickupService {
    private readonly supabaseService;
    private readonly logger;
    private readonly tableName;
    private readonly itemsTableName;
    constructor(supabaseService: SupabaseService);
    create(createPickupDto: CreatePickupDto): Promise<PickupRequest>;
    findBySellerId(sellerId: string): Promise<PickupRequest[]>;
    findAll(): Promise<PickupRequest[]>;
    findById(id: string): Promise<PickupRequest>;
    findByStatus(status: string): Promise<PickupRequest[]>;
}
