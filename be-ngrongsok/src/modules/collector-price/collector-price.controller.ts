import { Controller, Get, Query, Param, UsePipes, ValidationPipe } from '@nestjs/common';
import { CollectorPriceService } from './collector-price.service';
import { GetCollectorPricesDto } from './dto/get-collector-prices.dto';

@Controller('collector-prices')
export class CollectorPriceController {
  constructor(private readonly collectorPriceService: CollectorPriceService) {}

  /**
   * Get all collector prices with scrap type details
   * GET /collector-prices?collector_id=xxx
   *
   * @param collectorId - Optional collector UUID to filter by
   * @returns Array of collector prices with scrap type details
   *
   * Example Response:
   * [
   *   {
   *     "collector_id": "uuid",
   *     "scrap_type": {
   *       "id": "uuid",
   *       "name": "Plastik",
   *       "unit": "kg"
   *     },
   *     "price_per_unit": 3000,
   *     "updated_at": "2026-04-02T00:00:00.000Z"
   *   }
   * ]
   */
  @Get()
  @UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
  async findAll(@Query() query: GetCollectorPricesDto) {
    return await this.collectorPriceService.findAll(query.collector_id);
  }

  /**
   * Get collector price by ID with scrap type details
   * GET /collector-prices/:id
   *
   * @param id - Collector price UUID
   * @returns Collector price with scrap type details
   */
  @Get(':id')
  async findById(@Param('id') id: string) {
    return await this.collectorPriceService.findById(id);
  }

  /**
   * Get prices by scrap type ID
   * GET /collector-prices/scrap-type/:scrapTypeId
   *
   * @param scrapTypeId - Scrap type UUID
   * @returns Array of collector prices for the scrap type
   */
  @Get('scrap-type/:scrapTypeId')
  async findByScrapTypeId(@Param('scrapTypeId') scrapTypeId: string) {
    return await this.collectorPriceService.findByScrapTypeId(scrapTypeId);
  }
}
