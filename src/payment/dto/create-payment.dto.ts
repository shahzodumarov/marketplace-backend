import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString, IsNotEmpty } from 'class-validator';

export class CreatePaymentDto {
  @ApiProperty() @IsNumber()
  order_id: number;

  @ApiProperty({ enum: ['CARD', 'CASH', 'ONLINE'] })
  @IsString() @IsNotEmpty()
  type: string;
}

export class UpdatePaymentStatusDto {
  @ApiProperty({ enum: ['PENDING', 'PAID', 'FAILED', 'REFUNDED'] })
  @IsString() @IsNotEmpty()
  status: string;
}
