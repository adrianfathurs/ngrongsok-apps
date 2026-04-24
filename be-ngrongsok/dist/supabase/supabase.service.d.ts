import { ConfigService } from '@nestjs/config';
import { SupabaseClient } from '@supabase/supabase-js';
export declare class SupabaseService {
    private configService;
    private readonly logger;
    private supabase;
    constructor(configService: ConfigService);
    get client(): SupabaseClient;
    from(tableName: string): import("@supabase/postgrest-js").PostgrestQueryBuilder<any, any, any, string, unknown>;
    rpc<T = any>(functionName: string, params?: any): Promise<T>;
}
