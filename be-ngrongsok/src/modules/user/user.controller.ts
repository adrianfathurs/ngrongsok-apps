import { Controller, Get, Param, Query, NotFoundException } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  /**
   * Get all users
   * GET /users
   */
  @Get()
  async findAll() {
    return await this.userService.findAll();
  }

  /**
   * Get user by ID
   * GET /users/:id
   */
  @Get(':id')
  async findById(@Param('id') id: string) {
    try {
      return await this.userService.findById(id);
    } catch (error) {
      throw new NotFoundException(error.message);
    }
  }

  /**
   * Get users by role
   * GET /users?role=xxx
   */
  @Get()
  async findByRole(@Query('role') role: string) {
    if (role) {
      return await this.userService.findByRole(role);
    }
    return await this.userService.findAll();
  }
}
