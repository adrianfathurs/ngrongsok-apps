import { Injectable, Logger, BadRequestException, ConflictException } from '@nestjs/common';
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

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  private readonly tableName = 'users';

  constructor(private readonly supabaseService: SupabaseService) {}

  /**
   * Register a new user
   * Creates user in Supabase Auth and public.users table
   *
   * @param signupDto - Signup data
   * @returns Created user with tokens
   */
  async signup(signupDto: SignupDto): Promise<AuthResponse> {
    try {
      // Check if user already exists in public.users
      const { data: existingUser } = await this.supabaseService
        .from(this.tableName)
        .select('id')
        .eq('email', signupDto.email)
        .single();

      if (existingUser) {
        throw new ConflictException('User with this email already exists');
      }

      // Create user in Supabase Auth
      const { data: authData, error: authError } = await this.supabaseService.client.auth.signUp({
        email: signupDto.email,
        password: signupDto.password,
        options: {
          data: {
            name: signupDto.name,
            phone: signupDto.phone || '',
            role: signupDto.role,
          },
        },
      });

      if (authError) {
        this.logger.error(`Error creating auth user: ${authError.message}`);
        throw new BadRequestException(`Failed to create auth user: ${authError.message}`);
      }

      if (!authData.user) {
        throw new BadRequestException('Failed to create user');
      }

      // Wait a moment for auth trigger to create user in public.users
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Try to get user from public.users (created by trigger)
      let dbUser;
      const { data: userFromDb, error: dbError } = await this.supabaseService
        .from(this.tableName)
        .select('*')
        .eq('id', authData.user.id)
        .single();

      if (dbError || !userFromDb) {
        // If trigger didn't work, create manually
        this.logger.warn('Auth trigger may have failed, creating user manually in public.users');

        const { data: manualUser, error: manualError } = await this.supabaseService
          .from(this.tableName)
          .insert({
            id: authData.user.id,
            email: signupDto.email,
            name: signupDto.name,
            phone: signupDto.phone || '',
            role: signupDto.role,
          })
          .select()
          .single();

        if (manualError) {
          this.logger.error(`Error creating user in public.users: ${manualError.message}`);
          throw new BadRequestException(`Failed to create user profile: ${manualError.message}`);
        }

        dbUser = manualUser;
      } else {
        dbUser = userFromDb;
      }

      this.logger.log(`User created successfully: ${dbUser.id}`);

      return {
        user: {
          id: dbUser.id,
          email: dbUser.email,
          name: dbUser.name,
          phone: dbUser.phone,
          role: dbUser.role,
          created_at: dbUser.created_at,
        },
        tokens: {
          access_token: authData.session?.access_token || '',
          refresh_token: authData.session?.refresh_token || '',
        },
      };
    } catch (error) {
      this.logger.error(`Failed to signup: ${error.message}`);
      throw error;
    }
  }
}
