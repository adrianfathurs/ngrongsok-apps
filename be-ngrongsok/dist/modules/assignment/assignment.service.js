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
var AssignmentService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssignmentService = void 0;
const common_1 = require("@nestjs/common");
const supabase_service_1 = require("../../supabase/supabase.service");
let AssignmentService = AssignmentService_1 = class AssignmentService {
    supabaseService;
    logger = new common_1.Logger(AssignmentService_1.name);
    tableName = 'assignments';
    pickupTableName = 'pickup_requests';
    constructor(supabaseService) {
        this.supabaseService = supabaseService;
    }
    async findByCourierId(courierId) {
        try {
            const { data, error } = await this.supabaseService
                .from(this.tableName)
                .select(`
          *,
          pickup_request:pickup_requests(*)
        `)
                .eq('courier_id', courierId)
                .order('assigned_at', { ascending: false });
            if (error) {
                this.logger.error(`Error fetching assignments for courier ${courierId}: ${error.message}`);
                throw error;
            }
            return data || [];
        }
        catch (error) {
            this.logger.error(`Failed to fetch assignments for courier ${courierId}: ${error.message}`);
            throw error;
        }
    }
    async findByPickupRequestId(pickupRequestId) {
        try {
            const { data, error } = await this.supabaseService
                .from(this.tableName)
                .select(`
          *,
          pickup_request:pickup_requests(*)
        `)
                .eq('pickup_request_id', pickupRequestId)
                .order('assigned_at', { ascending: false });
            if (error) {
                this.logger.error(`Error fetching assignments for pickup ${pickupRequestId}: ${error.message}`);
                throw error;
            }
            return data || [];
        }
        catch (error) {
            this.logger.error(`Failed to fetch assignments for pickup ${pickupRequestId}: ${error.message}`);
            throw error;
        }
    }
    async findAll() {
        try {
            const { data, error } = await this.supabaseService
                .from(this.tableName)
                .select(`
          *,
          pickup_request:pickup_requests(*)
        `)
                .order('assigned_at', { ascending: false });
            if (error) {
                this.logger.error(`Error fetching all assignments: ${error.message}`);
                throw error;
            }
            return data || [];
        }
        catch (error) {
            this.logger.error(`Failed to fetch all assignments: ${error.message}`);
            throw error;
        }
    }
    async findById(id) {
        try {
            const { data, error } = await this.supabaseService
                .from(this.tableName)
                .select(`
          *,
          pickup_request:pickup_requests(*)
        `)
                .eq('id', id)
                .single();
            if (error) {
                this.logger.error(`Error fetching assignment ${id}: ${error.message}`);
                throw error;
            }
            return data;
        }
        catch (error) {
            this.logger.error(`Failed to fetch assignment ${id}: ${error.message}`);
            throw error;
        }
    }
    async findActiveByCourierId(courierId) {
        try {
            const { data, error } = await this.supabaseService
                .from(this.tableName)
                .select(`
          *,
          pickup_request:pickup_requests(*)
        `)
                .eq('courier_id', courierId)
                .is('completed_at', null)
                .order('assigned_at', { ascending: false });
            if (error) {
                this.logger.error(`Error fetching active assignments for courier ${courierId}: ${error.message}`);
                throw error;
            }
            return data || [];
        }
        catch (error) {
            this.logger.error(`Failed to fetch active assignments for courier ${courierId}: ${error.message}`);
            throw error;
        }
    }
    async findCompletedByCourierId(courierId) {
        try {
            const { data, error } = await this.supabaseService
                .from(this.tableName)
                .select(`
          *,
          pickup_request:pickup_requests(*)
        `)
                .eq('courier_id', courierId)
                .not('completed_at', 'is', null)
                .order('completed_at', { ascending: false });
            if (error) {
                this.logger.error(`Error fetching completed assignments for courier ${courierId}: ${error.message}`);
                throw error;
            }
            return data || [];
        }
        catch (error) {
            this.logger.error(`Failed to fetch completed assignments for courier ${courierId}: ${error.message}`);
            throw error;
        }
    }
};
exports.AssignmentService = AssignmentService;
exports.AssignmentService = AssignmentService = AssignmentService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [supabase_service_1.SupabaseService])
], AssignmentService);
//# sourceMappingURL=assignment.service.js.map