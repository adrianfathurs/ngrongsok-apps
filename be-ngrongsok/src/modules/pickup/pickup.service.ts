import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import { SupabaseService } from '../../supabase/supabase.service';
import { CreatePickupDto } from './dto/create-pickup.dto';
import { convertLatLngToPoint } from '../../common/utils/geo.utils';

export interface PickupItem {
  scrap_type_id: string;
  quantity: number;
  estimated_weight: number;
}

export interface CreatePickupRequest {
  seller_id: string;
  lat: number;
  lng: number;
  address: string;
  items?: PickupItem[];
}

export interface PickupRequest {
  id: string;
  seller_id: string;
  location: string;
  address: string;
  status: string;
  scheduled_at: string;
  created_at: string;
}

@Injectable()
export class PickupService {
  private readonly logger = new Logger(PickupService.name);
  private readonly tableName = 'pickup_requests';
  private readonly itemsTableName = 'pickup_items';

  constructor(private readonly supabaseService: SupabaseService) {}

  /**
   * Create a new pickup request
   * Converts lat/lng to PostGIS POINT format for storage
   * The database trigger will automatically assign nearest courier
   *
   * @param createPickupDto - Pickup request data
   * @returns Created pickup request
   */
  async create(createPickupDto: CreatePickupDto): Promise<PickupRequest> {
    try {
      // Convert lat/lng to PostGIS POINT format
      const location = convertLatLngToPoint(createPickupDto.lat, createPickupDto.lng);

      // Create pickup request with location as PostGIS point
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
        throw new BadRequestException(`Failed to create pickup request: ${error.message}`);
      }

      this.logger.log(`Pickup request created: ${data.id}`);
      return data;
    } catch (error) {
      this.logger.error(`Failed to create pickup request: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get pickup requests by seller ID
   * @param sellerId - Seller UUID
   * @returns Array of pickup requests for the seller
   */
  async findBySellerId(sellerId: string): Promise<PickupRequest[]> {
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
    } catch (error) {
      this.logger.error(`Failed to fetch pickups for seller ${sellerId}: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get all pickup requests (admin only)
   * @returns Array of all pickup requests
   */
  async findAll(): Promise<PickupRequest[]> {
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
    } catch (error) {
      this.logger.error(`Failed to fetch all pickups: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get pickup request by ID
   * @param id - Pickup request UUID
   * @returns Pickup request details
   */
  async findById(id: string): Promise<PickupRequest> {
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
    } catch (error) {
      this.logger.error(`Failed to fetch pickup ${id}: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get pickup requests by status
   * @param status - Status filter (pending, assigned, in_progress, completed, cancelled)
   * @returns Array of pickup requests with specified status
   */
  async findByStatus(status: string): Promise<PickupRequest[]> {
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
    } catch (error) {
      this.logger.error(`Failed to fetch pickups by status ${status}: ${error.message}`);
      throw error;
    }
  }
}
