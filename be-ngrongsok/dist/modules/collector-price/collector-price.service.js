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
var CollectorPriceService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CollectorPriceService = void 0;
const common_1 = require("@nestjs/common");
const supabase_service_1 = require("../../supabase/supabase.service");
let CollectorPriceService = CollectorPriceService_1 = class CollectorPriceService {
    supabaseService;
    logger = new common_1.Logger(CollectorPriceService_1.name);
    tableName = 'collector_prices';
    scrapTypesTableName = 'scrap_types';
    constructor(supabaseService) {
        this.supabaseService = supabaseService;
    }
    async findAll(collectorId) {
        try {
            let query = this.supabaseService
                .from(this.tableName)
                .select(`
          id,
          collector_id,
          scrap_type_id,
          price_per_unit,
          updated_at,
          scrap_type:scrap_types(
            id,
            name,
            unit
          )
        `);
            if (collectorId) {
                query = query.eq('collector_id', collectorId);
            }
            const { data, error } = await query.order('updated_at', {
                ascending: false,
            });
            if (error) {
                this.logger.error(`Error fetching collector prices: ${error.message}`);
                throw error;
            }
            const mappedData = data.map((item) => ({
                collector_id: item.collector_id,
                scrap_type: Array.isArray(item.scrap_type)
                    ? item.scrap_type[0]
                    : item.scrap_type,
                price_per_unit: item.price_per_unit,
                updated_at: item.updated_at,
            }));
            return mappedData || [];
        }
        catch (error) {
            this.logger.error(`Failed to fetch collector prices: ${error.message}`);
            throw error;
        }
    }
    async findById(id) {
        try {
            const { data, error } = await this.supabaseService
                .from(this.tableName)
                .select(`
          id,
          collector_id,
          scrap_type_id,
          price_per_unit,
          updated_at,
          scrap_type:scrap_types(
            id,
            name,
            unit
          )
        `)
                .eq('id', id)
                .single();
            if (error) {
                this.logger.error(`Error fetching collector price ${id}: ${error.message}`);
                throw error;
            }
            return {
                collector_id: data.collector_id,
                scrap_type: Array.isArray(data.scrap_type)
                    ? data.scrap_type[0]
                    : data.scrap_type,
                price_per_unit: data.price_per_unit,
                updated_at: data.updated_at,
            };
        }
        catch (error) {
            this.logger.error(`Failed to fetch collector price ${id}: ${error.message}`);
            throw error;
        }
    }
    async findByScrapTypeId(scrapTypeId) {
        try {
            const { data, error } = await this.supabaseService
                .from(this.tableName)
                .select(`
          id,
          collector_id,
          scrap_type_id,
          price_per_unit,
          updated_at,
          scrap_type:scrap_types(
            id,
            name,
            unit
          )
        `)
                .eq('scrap_type_id', scrapTypeId)
                .order('price_per_unit', { ascending: false });
            if (error) {
                this.logger.error(`Error fetching prices for scrap type ${scrapTypeId}: ${error.message}`);
                throw error;
            }
            const mappedData = data.map((item) => ({
                collector_id: item.collector_id,
                scrap_type: Array.isArray(item.scrap_type)
                    ? item.scrap_type[0]
                    : item.scrap_type,
                price_per_unit: item.price_per_unit,
                updated_at: item.updated_at,
            }));
            return mappedData || [];
        }
        catch (error) {
            this.logger.error(`Failed to fetch prices for scrap type ${scrapTypeId}: ${error.message}`);
            throw error;
        }
    }
};
exports.CollectorPriceService = CollectorPriceService;
exports.CollectorPriceService = CollectorPriceService = CollectorPriceService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [supabase_service_1.SupabaseService])
], CollectorPriceService);
//# sourceMappingURL=collector-price.service.js.map