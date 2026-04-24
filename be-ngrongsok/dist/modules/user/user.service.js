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
var UserService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const supabase_service_1 = require("../../supabase/supabase.service");
let UserService = UserService_1 = class UserService {
    supabaseService;
    logger = new common_1.Logger(UserService_1.name);
    tableName = 'users';
    constructor(supabaseService) {
        this.supabaseService = supabaseService;
    }
    async findAll() {
        try {
            const { data, error } = await this.supabaseService
                .from(this.tableName)
                .select('*')
                .order('created_at', { ascending: false });
            if (error) {
                this.logger.error(`Error fetching users: ${error.message}`);
                throw error;
            }
            return data || [];
        }
        catch (error) {
            this.logger.error(`Failed to fetch users: ${error.message}`);
            throw error;
        }
    }
    async findById(id) {
        try {
            const { data, error } = await this.supabaseService
                .from(this.tableName)
                .select('*')
                .eq('id', id)
                .single();
            if (error) {
                this.logger.error(`Error fetching user ${id}: ${error.message}`);
                throw new common_1.NotFoundException(`User with ID ${id} not found`);
            }
            return data;
        }
        catch (error) {
            this.logger.error(`Failed to fetch user ${id}: ${error.message}`);
            throw error;
        }
    }
    async findByRole(role) {
        try {
            const { data, error } = await this.supabaseService
                .from(this.tableName)
                .select('*')
                .eq('role', role)
                .order('created_at', { ascending: false });
            if (error) {
                this.logger.error(`Error fetching users by role ${role}: ${error.message}`);
                throw error;
            }
            return data || [];
        }
        catch (error) {
            this.logger.error(`Failed to fetch users by role ${role}: ${error.message}`);
            throw error;
        }
    }
};
exports.UserService = UserService;
exports.UserService = UserService = UserService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [supabase_service_1.SupabaseService])
], UserService);
//# sourceMappingURL=user.service.js.map