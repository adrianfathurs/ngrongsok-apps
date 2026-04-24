import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { SupabaseService } from '../../supabase/supabase.service';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  created_at: string;
}

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);
  private readonly tableName = 'users';

  constructor(private readonly supabaseService: SupabaseService) {}

  /**
   * Get all users
   * @returns Array of all users
   */
  async findAll(): Promise<User[]> {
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
    } catch (error) {
      this.logger.error(`Failed to fetch users: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get user by ID
   * @param id - User UUID
   * @returns User object
   */
  async findById(id: string): Promise<User> {
    try {
      const { data, error } = await this.supabaseService
        .from(this.tableName)
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        this.logger.error(`Error fetching user ${id}: ${error.message}`);
        throw new NotFoundException(`User with ID ${id} not found`);
      }

      return data;
    } catch (error) {
      this.logger.error(`Failed to fetch user ${id}: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get users by role
   * @param role - User role (superadmin, seller, collector, courier, factory)
   * @returns Array of users with specified role
   */
  async findByRole(role: string): Promise<User[]> {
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
    } catch (error) {
      this.logger.error(`Failed to fetch users by role ${role}: ${error.message}`);
      throw error;
    }
  }
}
