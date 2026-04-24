import { SupabaseService } from '../../supabase/supabase.service';
export interface User {
    id: string;
    name: string;
    email: string;
    phone: string;
    role: string;
    created_at: string;
}
export declare class UserService {
    private readonly supabaseService;
    private readonly logger;
    private readonly tableName;
    constructor(supabaseService: SupabaseService);
    findAll(): Promise<User[]>;
    findById(id: string): Promise<User>;
    findByRole(role: string): Promise<User[]>;
}
