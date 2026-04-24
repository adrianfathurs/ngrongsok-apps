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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CollectorPriceController = void 0;
const common_1 = require("@nestjs/common");
const collector_price_service_1 = require("./collector-price.service");
const get_collector_prices_dto_1 = require("./dto/get-collector-prices.dto");
let CollectorPriceController = class CollectorPriceController {
    collectorPriceService;
    constructor(collectorPriceService) {
        this.collectorPriceService = collectorPriceService;
    }
    async findAll(query) {
        return await this.collectorPriceService.findAll(query.collector_id);
    }
    async findById(id) {
        return await this.collectorPriceService.findById(id);
    }
    async findByScrapTypeId(scrapTypeId) {
        return await this.collectorPriceService.findByScrapTypeId(scrapTypeId);
    }
};
exports.CollectorPriceController = CollectorPriceController;
__decorate([
    (0, common_1.Get)(),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({ transform: true, whitelist: true })),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [get_collector_prices_dto_1.GetCollectorPricesDto]),
    __metadata("design:returntype", Promise)
], CollectorPriceController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CollectorPriceController.prototype, "findById", null);
__decorate([
    (0, common_1.Get)('scrap-type/:scrapTypeId'),
    __param(0, (0, common_1.Param)('scrapTypeId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CollectorPriceController.prototype, "findByScrapTypeId", null);
exports.CollectorPriceController = CollectorPriceController = __decorate([
    (0, common_1.Controller)('collector-prices'),
    __metadata("design:paramtypes", [collector_price_service_1.CollectorPriceService])
], CollectorPriceController);
//# sourceMappingURL=collector-price.controller.js.map