import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsNotEmpty, IsOptional, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateProductDto {
  @ApiProperty() @IsString() @IsNotEmpty()
  name: string;

  @ApiProperty({ required: false }) @IsOptional() @IsString()
  description?: string;

  @ApiProperty() @Type(() => Number) @IsNumber() @Min(0)
  price: number;

  @ApiProperty() @Type(() => Number) @IsNumber() @Min(0)
  quantity: number;

  @ApiProperty() @Type(() => Number) @IsNumber()
  category_id: number;
}

export class UpdateProductDto {
  @ApiProperty({ required: false }) @IsOptional() @IsString()
  name?: string;

  @ApiProperty({ required: false }) @IsOptional() @IsString()
  description?: string;

  @ApiProperty({ required: false }) @IsOptional() @Type(() => Number) @IsNumber() @Min(0)
  price?: number;

  @ApiProperty({ required: false }) @IsOptional() @Type(() => Number) @IsNumber() @Min(0)
  quantity?: number;

  @ApiProperty({ required: false }) @IsOptional() @Type(() => Number) @IsNumber()
  category_id?: number;
}
