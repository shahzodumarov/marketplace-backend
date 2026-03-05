import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsArray, ValidateNested, IsNumber, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class OrderItemDto {
  @ApiProperty() @IsNumber()
  product_id: number;

  @ApiProperty() @IsNumber() @Min(1)
  amount: number;
}

export class CreateOrderDto {
  @ApiProperty() @IsString() @IsNotEmpty()
  addresss: string;

  @ApiProperty({ type: [OrderItemDto] })
  @IsArray() @ValidateNested({ each: true }) @Type(() => OrderItemDto)
  items: OrderItemDto[];
}

export class UpdateOrderStatusDto {
  @ApiProperty({ enum: ['PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'] })
  @IsString() @IsNotEmpty()
  status: string;
}
