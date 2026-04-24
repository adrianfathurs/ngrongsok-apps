import { SupabaseService } from '../../supabase/supabase.service';
import { SignupDto } from './dto/signup.dto';
export interface AuthResponse {
    user: {
        id: string;
        email: string;
        name: string;
        phone: string;
        role: string;
        created_at: string;
    };
    tokens: {
        access_token: string;
        refresh_token: string;
    };
}
export declare class AuthService {
    private readonly supabaseService;
    private readonly logger;
    private readonly tableName;
    constructor(supabaseService: SupabaseService);
    signup(signupDto: SignupDto): Promise<AuthResponse>;
}
