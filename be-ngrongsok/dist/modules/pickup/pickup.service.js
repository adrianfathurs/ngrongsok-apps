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
var PickupService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PickupService = void 0;
const common_1 = require("@nestjs/common");
const supabase_service_1 = require("../../supabase/supabase.service");
const geo_utils_1 = require("../../common/utils/geo.utils");
let PickupService = PickupService_1 = class PickupService {
    supabaseService;
    logger = new common_1.Logger(PickupService_1.name);
    tableName = 'pickup_requests';
    itemsTableName = 'pickup_items';
    constructor(supabaseService) {
        this.supabaseService = supabaseService;
    }
    async create(createPickupDto) {
        try {
            const location = (0, geo_utils_1.convertLatLngToPoint)(createPickupDto.lat, createPickupDto.lng);
            const { data, error } = await this.supabaseService
                .from(this.tableName)
                .insert({
                seller_id: createPickupDto.seller_id,
                location: location,
                address: createPickupDto.address,
                status: 'waiting',
            })
                .select()
                .single();
            if (error) {
                this.logger.error(`Error creating pickup request: ${error.message}`);
                throw new common_1.BadRequestException(`Failed to create pickup request: ${error.message}`);
            }
            this.logger.log(`Pickup request created: ${data.id}`);
            return data;
        }
        catch (error) {
            this.logger.error(`Failed to create pickup request: ${error.message}`);
            throw error;
        }
    }
    async findBySellerId(sellerId) {
        try {
            const { data, error } = await this.supabaseService
                .from(this.tableName)
                .select('*')
                .eq('seller_id', sellerId)
                .order('created_at', { ascending: false });
            if (error) {
                this.logger.error(`Error fetching pickups for seller ${sellerId}: ${error.message}`);
                throw error;
            }
            return data || [];
        }
        catch (error) {
            this.logger.error(`Failed to fetch pickups for seller ${sellerId}: ${error.message}`);
            throw error;
        }
    }
    async findAll() {
        try {
            const { data, error } = await this.supabaseService
                .from(this.tableName)
                .select('*')
                .order('created_at', { ascending: false });
            if (error) {
                this.logger.error(`Error fetching all pickups: ${error.message}`);
                throw error;
            }
            return data || [];
        }
        catch (error) {
            this.logger.error(`Failed to fetch all pickups: ${error.message}`);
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
                this.logger.error(`Error fetching pickup ${id}: ${error.message}`);
                throw error;
            }
            return data;
        }
        catch (error) {
            this.logger.error(`Failed to fetch pickup ${id}: ${error.message}`);
            throw error;
        }
    }
    async findByStatus(status) {
        try {
            const { data, error } = await this.supabaseService
                .from(this.tableName)
                .select('*')
                .eq('status', status)
                .order('created_at', { ascending: false });
            if (error) {
                this.logger.error(`Error fetching pickups by status ${status}: ${error.message}`);
                throw error;
            }
            return data || [];
        }
        catch (error) {
            this.logger.error(`Failed to fetch pickups by status ${status}: ${error.message}`);
            throw error;
        }
    }
};
exports.PickupService = PickupService;
exports.PickupService = PickupService = PickupService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [supabase_service_1.SupabaseService])
], PickupService);
//# sourceMappingURL=pickup.service.js.map