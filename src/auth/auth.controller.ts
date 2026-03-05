import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { AdminLoginDto, SellerLoginDto, CustomerLoginDto } from './dto/login.dto';
import { RegisterSellerDto, RegisterCustomerDto } from './dto/register.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post('admin/login')
  @ApiOperation({ summary: 'Admin login' })
  adminLogin(@Body() dto: AdminLoginDto) {
    return this.auth.adminLogin(dto);
  }

  @Post('seller/register')
  @ApiOperation({ summary: 'Seller register' })
  sellerRegister(@Body() dto: RegisterSellerDto) {
    return this.auth.sellerRegister(dto);
  }

  @Post('seller/login')
  @ApiOperation({ summary: 'Seller login' })
  sellerLogin(@Body() dto: SellerLoginDto) {
    return this.auth.sellerLogin(dto);
  }

  @Post('customer/register')
  @ApiOperation({ summary: 'Customer register' })
  customerRegister(@Body() dto: RegisterCustomerDto) {
    return this.auth.customerRegister(dto);
  }

  @Post('customer/login')
  @ApiOperation({ summary: 'Customer login' })
  customerLogin(@Body() dto: CustomerLoginDto) {
    return this.auth.customerLogin(dto);
  }
}
