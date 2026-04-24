import { Controller, Get, Param, Query } from '@nestjs/common';
import { AssignmentService } from './assignment.service';
import { FindAssignmentDto } from './dto/find-assignment.dto';

@Controller('assignments')
export class AssignmentController {
  constructor(private readonly assignmentService: AssignmentService) {}

  /**
   * Get assignments by courier ID with pickup details
   * GET /assignments?courier_id=xxx
   */
  @Get()
  async findByCourierId(@Query('courier_id') courierId: string) {
    if (courierId) {
      return await this.assignmentService.findByCourierId(courierId);
    }
    return await this.assignmentService.findAll();
  }

  /**
   * Get active assignments for a courier
   * GET /assignments/courier/:courierId/active
   */
  @Get('courier/:courierId/active')
  async findActiveByCourierId(@Param('courierId') courierId: string) {
    return await this.assignmentService.findActiveByCourierId(courierId);
  }

  /**
   * Get completed assignments for a courier
   * GET /assignments/courier/:courierId/completed
   */
  @Get('courier/:courierId/completed')
  async findCompletedByCourierId(@Param('courierId') courierId: string) {
    return await this.assignmentService.findCompletedByCourierId(courierId);
  }

  /**
   * Get assignment by ID
   * GET /assignments/:id
   */
  @Get(':id')
  async findById(@Param('id') id: string) {
    return await this.assignmentService.findById(id);
  }
}
