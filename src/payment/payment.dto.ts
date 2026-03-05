// ─── payment.dto.ts ───────────────────────────────────────────────────────────
import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsNumber, IsPositive } from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePaymentDto {
  @ApiProperty({ description: 'Order ID' })
  @IsNumber()
  @IsPositive()
  @Type(() => Number)
  order_id: number;

  @ApiProperty({ enum: ['CARD', 'CASH', 'TRANSFER'] })
  @IsEnum(['CARD', 'CASH', 'TRANSFER'])
  type: string;
}

export class UpdatePaymentStatusDto {
  @ApiProperty({ enum: ['PENDING', 'PAID', 'FAILED', 'REFUNDED'] })
  @IsEnum(['PENDING', 'PAID', 'FAILED', 'REFUNDED'])
  status: string;
}
