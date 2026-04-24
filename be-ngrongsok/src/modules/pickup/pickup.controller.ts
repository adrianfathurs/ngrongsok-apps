import { Controller, Get, Post, Param, Query, Body, UsePipes, ValidationPipe } from '@nestjs/common';
import { PickupService } from './pickup.service';
import { CreatePickupDto } from './dto/create-pickup.dto';
import { FindPickupDto } from './dto/find-pickup.dto';

@Controller('pickup')
export class PickupController {
  constructor(private readonly pickupService: PickupService) {}

  /**
   * Create a new pickup request
   * POST /pickup
   * Body: { seller_id, lat, lng, address }
   */
  @Post()
  @UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
  async create(@Body() createPickupDto: CreatePickupDto) {
    return await this.pickupService.create(createPickupDto);
  }

  /**
   * Get pickup list by seller ID
   * GET /pickup?seller_id=xxx
   */
  @Get()
  async findBySellerId(@Query('seller_id') sellerId: string) {
    if (sellerId) {
      return await this.pickupService.findBySellerId(sellerId);
    }
    return await this.pickupService.findAll();
  }

  /**
   * Get pickup by status
   * GET /pickup/status/:status
   */
  @Get('status/:status')
  async findByStatus(@Param('status') status: string) {
    return await this.pickupService.findByStatus(status);
  }

  /**
   * Get pickup by ID
   * GET /pickup/:id
   */
  @Get(':id')
  async findById(@Param('id') id: string) {
    return await this.pickupService.findById(id);
  }
}
