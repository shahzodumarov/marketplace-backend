import { Controller, Get, Put, Post, Delete, Body, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { CustomerService } from './customer.service';
import { JwtAuthGuard, RolesGuard } from '../common/guards';
import { Roles, CurrentUser } from '../common/decorators';
import { Role } from '../common/enums';

@ApiTags('Customers')
@Controller('customers')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class CustomerController {
  constructor(private service: CustomerService) {}

  @Get('profile')
  @Roles(Role.CUSTOMER)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Get my profile' })
  getProfile(@CurrentUser('id') id: string) { return this.service.getProfile(Number(id)); }

  @Put('profile')
  @Roles(Role.CUSTOMER)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Update profile' })
  updateProfile(@CurrentUser('id') id: string, @Body() data: any) {
    return this.service.updateProfile(Number(id), data);
  }

  @Get('cards')
  @Roles(Role.CUSTOMER)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Get my cards' })
  getCards(@CurrentUser('id') id: string) { return this.service.getCards(Number(id)); }

  @Post('cards')
  @Roles(Role.CUSTOMER)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Add card' })
  addCard(@CurrentUser('id') id: string, @Body() data: any) {
    return this.service.addCard(Number(id), data);
  }

  @Delete('cards/:cardId')
  @Roles(Role.CUSTOMER)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Remove card' })
  removeCard(@Param('cardId', ParseIntPipe) cardId: number, @CurrentUser('id') id: string) {
    return this.service.removeCard(cardId, Number(id));
  }

  // Admin
  @Get()
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'All customers (Admin)' })
  findAll() { return this.service.findAll(); }
}
