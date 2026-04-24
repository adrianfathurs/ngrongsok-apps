import { ExecutionContext, CanActivate } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { SupabaseService } from '../supabase/supabase.service';
export declare class AuthGuard implements CanActivate {
    private readonly reflector;
    private readonly configService;
    private readonly supabaseService;
    private supabaseAdmin;
    constructor(reflector: Reflector, configService: ConfigService, supabaseService: SupabaseService);
    canActivate(context: ExecutionContext): Promise<boolean>;
    private extractTokenFromHeader;
}
