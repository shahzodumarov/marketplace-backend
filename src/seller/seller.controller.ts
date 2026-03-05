import { Controller, Get, Put, Body, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { SellerService } from './seller.service';
import { JwtAuthGuard, RolesGuard } from '../common/guards';
import { Roles, CurrentUser } from '../common/decorators';
import { Role } from '../common/enums';

@ApiTags('Sellers')
@Controller('sellers')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class SellerController {
  constructor(private service: SellerService) {}

  @Get('profile')
  @Roles(Role.SELLER)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Get my profile (Seller)' })
  getProfile(@CurrentUser('id') id: string) { return this.service.getProfile(Number(id)); }

  @Put('profile')
  @Roles(Role.SELLER)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Update my profile (Seller)' })
  updateProfile(@CurrentUser('id') id: string, @Body() data: any) {
    return this.service.updateProfile(Number(id), data);
  }

  @Get('orders')
  @Roles(Role.SELLER)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'My product orders (Seller)' })
  myOrders(@CurrentUser('id') id: string) { return this.service.getMyOrders(Number(id)); }

  @Get('stats')
  @Roles(Role.SELLER)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'My statistics (Seller)' })
  stats(@CurrentUser('id') id: string) { return this.service.getStats(Number(id)); }

  // Admin routes
  @Get()
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'All sellers (Admin)' })
  findAll() { return this.service.findAll(); }

  @Put(':id/activate')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Activate seller (Admin)' })
  activate(@Param('id', ParseIntPipe) id: number) { return this.service.toggleActive(id, true); }

  @Put(':id/deactivate')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Deactivate seller (Admin)' })
  deactivate(@Param('id', ParseIntPipe) id: number) { return this.service.toggleActive(id, false); }
}
