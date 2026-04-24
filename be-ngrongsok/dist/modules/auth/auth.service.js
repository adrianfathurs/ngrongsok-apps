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
var AuthService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const supabase_service_1 = require("../../supabase/supabase.service");
let AuthService = AuthService_1 = class AuthService {
    supabaseService;
    logger = new common_1.Logger(AuthService_1.name);
    tableName = 'users';
    constructor(supabaseService) {
        this.supabaseService = supabaseService;
    }
    async signup(signupDto) {
        try {
            const { data: existingUser } = await this.supabaseService
                .from(this.tableName)
                .select('id')
                .eq('email', signupDto.email)
                .single();
            if (existingUser) {
                throw new common_1.ConflictException('User with this email already exists');
            }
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
                throw new common_1.BadRequestException(`Failed to create auth user: ${authError.message}`);
            }
            if (!authData.user) {
                throw new common_1.BadRequestException('Failed to create user');
            }
            await new Promise(resolve => setTimeout(resolve, 1000));
            let dbUser;
            const { data: userFromDb, error: dbError } = await this.supabaseService
                .from(this.tableName)
                .select('*')
                .eq('id', authData.user.id)
                .single();
            if (dbError || !userFromDb) {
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
                    throw new common_1.BadRequestException(`Failed to create user profile: ${manualError.message}`);
                }
                dbUser = manualUser;
            }
            else {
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
        }
        catch (error) {
            this.logger.error(`Failed to signup: ${error.message}`);
            throw error;
        }
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = AuthService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [supabase_service_1.SupabaseService])
], AuthService);
//# sourceMappingURL=auth.service.js.map