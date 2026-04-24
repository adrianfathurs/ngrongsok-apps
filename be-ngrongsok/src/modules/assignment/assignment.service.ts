import { Injectable, Logger } from '@nestjs/common';
import { SupabaseService } from '../../supabase/supabase.service';

export interface Assignment {
  id: string;
  courier_id: string;
  pickup_request_id: string;
  assigned_at: string;
  picked_at?: string;
  completed_at?: string;
  pickup_request?: {
    id: string;
    seller_id: string;
    lat: number;
    lng: number;
    address: string;
    status: string;
    scheduled_at: string;
    created_at: string;
  };
}

@Injectable()
export class AssignmentService {
  private readonly logger = new Logger(AssignmentService.name);
  private readonly tableName = 'assignments';
  private readonly pickupTableName = 'pickup_requests';

  constructor(private readonly supabaseService: SupabaseService) {}

  /**
   * Get assignments by courier ID with pickup details
   * Uses join query to fetch related pickup information
   *
   * @param courierId - Courier UUID
   * @returns Array of assignments with pickup details
   */
  async findByCourierId(courierId: string): Promise<Assignment[]> {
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
        this.logger.error(
          `Error fetching assignments for courier ${courierId}: ${error.message}`,
        );
        throw error;
      }

      return data || [];
    } catch (error) {
      this.logger.error(
        `Failed to fetch assignments for courier ${courierId}: ${error.message}`,
      );
      throw error;
    }
  }

  /**
   * Get assignments by pickup request ID
   * @param pickupRequestId - Pickup request UUID
   * @returns Array of assignments for the pickup request
   */
  async findByPickupRequestId(pickupRequestId: string): Promise<Assignment[]> {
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
        this.logger.error(
          `Error fetching assignments for pickup ${pickupRequestId}: ${error.message}`,
        );
        throw error;
      }

      return data || [];
    } catch (error) {
      this.logger.error(
        `Failed to fetch assignments for pickup ${pickupRequestId}: ${error.message}`,
      );
      throw error;
    }
  }

  /**
   * Get all assignments (admin only)
   * @returns Array of all assignments with pickup details
   */
  async findAll(): Promise<Assignment[]> {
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
    } catch (error) {
      this.logger.error(`Failed to fetch all assignments: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get assignment by ID
   * @param id - Assignment UUID
   * @returns Assignment details with pickup information
   */
  async findById(id: string): Promise<Assignment> {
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
    } catch (error) {
      this.logger.error(`Failed to fetch assignment ${id}: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get active assignments for a courier
   * Active assignments are those that are not completed yet
   * @param courierId - Courier UUID
   * @returns Array of active assignments
   */
  async findActiveByCourierId(courierId: string): Promise<Assignment[]> {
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
        this.logger.error(
          `Error fetching active assignments for courier ${courierId}: ${error.message}`,
        );
        throw error;
      }

      return data || [];
    } catch (error) {
      this.logger.error(
        `Failed to fetch active assignments for courier ${courierId}: ${error.message}`,
      );
      throw error;
    }
  }

  /**
   * Get completed assignments for a courier
   * @param courierId - Courier UUID
   * @returns Array of completed assignments
   */
  async findCompletedByCourierId(courierId: string): Promise<Assignment[]> {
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
        this.logger.error(
          `Error fetching completed assignments for courier ${courierId}: ${error.message}`,
        );
        throw error;
      }

      return data || [];
    } catch (error) {
      this.logger.error(
        `Failed to fetch completed assignments for courier ${courierId}: ${error.message}`,
      );
      throw error;
    }
  }
}
