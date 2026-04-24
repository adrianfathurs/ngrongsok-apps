import { Injectable, Logger } from '@nestjs/common';
import { SupabaseService } from '../../supabase/supabase.service';

export interface ScrapType {
  id: string;
  name: string;
  unit: string;
}

export interface CollectorPrice {
  id: string;
  collector_id: string;
  scrap_type_id: string;
  price_per_unit: number;
  updated_at: string;
}

export interface CollectorPriceWithScrapType {
  collector_id: string;
  scrap_type: ScrapType;
  price_per_unit: number;
  updated_at: string;
}

@Injectable()
export class CollectorPriceService {
  private readonly logger = new Logger(CollectorPriceService.name);
  private readonly tableName = 'collector_prices';
  private readonly scrapTypesTableName = 'scrap_types';

  constructor(private readonly supabaseService: SupabaseService) {}

  /**
   * Get collector prices with scrap type details
   * Joins collector_prices with scrap_types
   *
   * @param collectorId - Optional collector UUID to filter by
   * @returns Array of collector prices with scrap type details
   */
  async findAll(collectorId?: string): Promise<CollectorPriceWithScrapType[]> {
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

      // Filter by collector_id if provided
      if (collectorId) {
        query = query.eq('collector_id', collectorId);
      }

      const { data, error } = await query.order('updated_at', {
        ascending: false,
      });

      if (error) {
        this.logger.error(
          `Error fetching collector prices: ${error.message}`,
        );
        throw error;
      }

      // Map the response to match the required format
      const mappedData = data.map((item: any) => ({
        collector_id: item.collector_id,
        scrap_type: Array.isArray(item.scrap_type)
          ? item.scrap_type[0]
          : item.scrap_type,
        price_per_unit: item.price_per_unit,
        updated_at: item.updated_at,
      }));

      return mappedData || [];
    } catch (error) {
      this.logger.error(
        `Failed to fetch collector prices: ${error.message}`,
      );
      throw error;
    }
  }

  /**
   * Get collector price by ID with scrap type details
   * @param id - Collector price UUID
   * @returns Collector price with scrap type details
   */
  async findById(id: string): Promise<CollectorPriceWithScrapType> {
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
        this.logger.error(
          `Error fetching collector price ${id}: ${error.message}`,
        );
        throw error;
      }

      // Map the response to match the required format
      return {
        collector_id: data.collector_id,
        scrap_type: Array.isArray(data.scrap_type)
          ? data.scrap_type[0]
          : data.scrap_type,
        price_per_unit: data.price_per_unit,
        updated_at: data.updated_at,
      };
    } catch (error) {
      this.logger.error(
        `Failed to fetch collector price ${id}: ${error.message}`,
      );
      throw error;
    }
  }

  /**
   * Get prices by scrap type ID
   * @param scrapTypeId - Scrap type UUID
   * @returns Array of collector prices for the scrap type
   */
  async findByScrapTypeId(
    scrapTypeId: string,
  ): Promise<CollectorPriceWithScrapType[]> {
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
        this.logger.error(
          `Error fetching prices for scrap type ${scrapTypeId}: ${error.message}`,
        );
        throw error;
      }

      // Map the response to match the required format
      const mappedData = data.map((item: any) => ({
        collector_id: item.collector_id,
        scrap_type: Array.isArray(item.scrap_type)
          ? item.scrap_type[0]
          : item.scrap_type,
        price_per_unit: item.price_per_unit,
        updated_at: item.updated_at,
      }));

      return mappedData || [];
    } catch (error) {
      this.logger.error(
        `Failed to fetch prices for scrap type ${scrapTypeId}: ${error.message}`,
      );
      throw error;
    }
  }
}
