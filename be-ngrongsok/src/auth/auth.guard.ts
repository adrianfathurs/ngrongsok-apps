import { Injectable, ExecutionContext, UnauthorizedException, CanActivate } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { getSupabaseAdmin } from './supabase';
import { SupabaseService } from '../supabase/supabase.service';

/**
 * AuthGuard - Validates Supabase JWT tokens
 *
 * This guard:
 * 1. Extracts the Bearer token from Authorization header
 * 2. Verifies the token using Supabase admin client
 * 3. Fetches the user from the users table
 * 4. Attaches the user object to the request
 *
 * @example
 * @UseGuards(AuthGuard)
 * @Post()
 * create() {}
 */
@Injectable()
export class AuthGuard implements CanActivate {
  private supabaseAdmin: any;

  constructor(
    private readonly reflector: Reflector,
    private readonly configService: ConfigService,
    private readonly supabaseService: SupabaseService,
  ) {
    const supabaseUrl = this.configService.get<string>('SUPABASE_URL');
    const supabaseServiceKey = this.configService.get<string>('SUPABASE_SERVICE_KEY');

    if (!supabaseUrl || !supabaseServiceKey) {
      throw new Error('SUPABASE_URL and SUPABASE_SERVICE_KEY must be defined in environment variables');
    }

    this.supabaseAdmin = getSupabaseAdmin(supabaseUrl, supabaseServiceKey);
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    // Extract token from Authorization header
    const authHeader = request.headers.authorization;
    if (!authHeader) {
      throw new UnauthorizedException('Authorization header is missing');
    }

    const token = this.extractTokenFromHeader(authHeader);
    if (!token) {
      throw new UnauthorizedException('Bearer token is missing');
    }

    try {
      // Verify token with Supabase
      const { data: authData, error: authError } = await this.supabaseAdmin.auth.getUser(token);

      if (authError || !authData.user) {
        throw new UnauthorizedException('Invalid or expired token');
      }

      // Fetch user from database
      const { data: user, error: userError } = await this.supabaseService
        .from('users')
        .select('*')
        .eq('id', authData.user.id)
        .single();

      if (userError || !user) {
        throw new UnauthorizedException('User not found in database');
      }

      // Attach user to request
      request.user = user;
      request.userId = user.id;

      return true;
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      throw new UnauthorizedException('Authentication failed');
    }
  }

  private extractTokenFromHeader(header: string): string | undefined {
    const [type, token] = header.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
