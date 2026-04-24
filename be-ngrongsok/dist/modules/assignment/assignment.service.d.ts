import { SupabaseService } from '../../supabase/supabase.service';
export interface Assignment {
    id: string;
    courier_id: string;
    pickup_request_id: string;
    assigned_at: string;
    picked_at?: string;
    completed_at?: string;
    pickup_request?: {
        id: string;
        seller_id: string;
        lat: number;
        lng: number;
        address: string;
        status: string;
        scheduled_at: string;
        created_at: string;
    };
}
export declare class AssignmentService {
    private readonly supabaseService;
    private readonly logger;
    private readonly tableName;
    private readonly pickupTableName;
    constructor(supabaseService: SupabaseService);
    findByCourierId(courierId: string): Promise<Assignment[]>;
    findByPickupRequestId(pickupRequestId: string): Promise<Assignment[]>;
    findAll(): Promise<Assignment[]>;
    findById(id: string): Promise<Assignment>;
    findActiveByCourierId(courierId: string): Promise<Assignment[]>;
    findCompletedByCourierId(courierId: string): Promise<Assignment[]>;
}
