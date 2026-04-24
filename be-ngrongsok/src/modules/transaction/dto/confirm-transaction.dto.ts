import { IsUUID, IsNotEmpty } from 'class-validator';

export class ConfirmTransactionDto {
  @IsUUID()
  @IsNotEmpty()
  pickup_request_id: string;
}
