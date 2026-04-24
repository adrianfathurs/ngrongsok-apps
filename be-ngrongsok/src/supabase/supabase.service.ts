import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class SupabaseService {
  private readonly logger = new Logger(SupabaseService.name);
  private supabase: SupabaseClient;

  constructor(private configService: ConfigService) {
    const supabaseUrl = this.configService.get<string>('SUPABASE_URL');
    const supabaseKey = this.configService.get<string>('SUPABASE_KEY');

    if (!supabaseUrl || !supabaseKey) {
      throw new Error(
        'SUPABASE_URL and SUPABASE_KEY must be defined in environment variables',
      );
    }

    this.supabase = createClient(supabaseUrl, supabaseKey);
    this.logger.log('Supabase client initialized successfully');
  }

  get client(): SupabaseClient {
    return this.supabase;
  }

  /**
   * Get a reference to a specific table
   * @param tableName - The name of the table
   * @returns Supabase table query builder
   */
  from(tableName: string) {
    return this.supabase.from(tableName);
  }

  /**
   * Execute a raw SQL query
   * @param sql - The SQL query to execute
   * @param params - Optional parameters for the query
   * @returns Query result
   */
  async rpc<T = any>(functionName: string, params?: any) {
    const { data, error } = await this.supabase.rpc(functionName, params);

    if (error) {
      this.logger.error(`RPC Error: ${error.message}`);
      throw error;
    }

    return data as T;
  }
}
