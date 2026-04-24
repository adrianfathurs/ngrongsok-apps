"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthGuard = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const config_1 = require("@nestjs/config");
const supabase_1 = require("./supabase");
const supabase_service_1 = require("../supabase/supabase.service");
let AuthGuard = class AuthGuard {
    reflector;
    configService;
    supabaseService;
    supabaseAdmin;
    constructor(reflector, configService, supabaseService) {
        this.reflector = reflector;
        this.configService = configService;
        this.supabaseService = supabaseService;
        const supabaseUrl = this.configService.get('SUPABASE_URL');
        const supabaseServiceKey = this.configService.get('SUPABASE_SERVICE_KEY');
        if (!supabaseUrl || !supabaseServiceKey) {
            throw new Error('SUPABASE_URL and SUPABASE_SERVICE_KEY must be defined in environment variables');
        }
        this.supabaseAdmin = (0, supabase_1.getSupabaseAdmin)(supabaseUrl, supabaseServiceKey);
    }
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const authHeader = request.headers.authorization;
        if (!authHeader) {
            throw new common_1.UnauthorizedException('Authorization header is missing');
        }
        const token = this.extractTokenFromHeader(authHeader);
        if (!token) {
            throw new common_1.UnauthorizedException('Bearer token is missing');
        }
        try {
            const { data: authData, error: authError } = await this.supabaseAdmin.auth.getUser(token);
            if (authError || !authData.user) {
                throw new common_1.UnauthorizedException('Invalid or expired token');
            }
            const { data: user, error: userError } = await this.supabaseService
                .from('users')
                .select('*')
                .eq('id', authData.user.id)
                .single();
            if (userError || !user) {
                throw new common_1.UnauthorizedException('User not found in database');
            }
            request.user = user;
            request.userId = user.id;
            return true;
        }
        catch (error) {
            if (error instanceof common_1.UnauthorizedException) {
                throw error;
            }
            throw new common_1.UnauthorizedException('Authentication failed');
        }
    }
    extractTokenFromHeader(header) {
        const [type, token] = header.split(' ') ?? [];
        return type === 'Bearer' ? token : undefined;
    }
};
exports.AuthGuard = AuthGuard;
exports.AuthGuard = AuthGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [core_1.Reflector,
        config_1.ConfigService,
        supabase_service_1.SupabaseService])
], AuthGuard);
//# sourceMappingURL=auth.guard.js.map