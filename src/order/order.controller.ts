import { Controller, Get, Post, Put, Body, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { OrderService } from './order.service';
import { CreateOrderDto, UpdateOrderStatusDto } from './dto/create-order.dto';
import { JwtAuthGuard, RolesGuard } from '../common/guards';
import { Roles, CurrentUser } from '../common/decorators';
import { Role } from '../common/enums';

@ApiTags('Orders')
@Controller('orders')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class OrderController {
  constructor(private service: OrderService) {}

  @Post()
  @Roles(Role.CUSTOMER)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Create order (Customer)' })
  create(@Body() dto: CreateOrderDto, @CurrentUser('id') customerId: string) {
    return this.service.create(dto, Number(customerId));
  }

  @Get('my')
  @Roles(Role.CUSTOMER)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'My orders (Customer)' })
  myOrders(@CurrentUser('id') customerId: string) {
    return this.service.findAllByCustomer(Number(customerId));
  }

  @Get()
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'All orders (Admin)' })
  findAll() { return this.service.findAll(); }

  @Get(':id')
  @ApiOperation({ summary: 'Get order detail' })
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') userId: string,
    @CurrentUser('role') role: string,
  ) {
    return this.service.findOne(id, Number(userId), role);
  }

  @Put(':id/status')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Update order status (Admin)' })
  updateStatus(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateOrderStatusDto) {
    return this.service.updateStatus(id, dto);
  }

  @Put(':id/cancel')
  @Roles(Role.CUSTOMER)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Cancel order (Customer)' })
  cancel(@Param('id', ParseIntPipe) id: number, @CurrentUser('id') customerId: string) {
    return this.service.cancelOrder(id, Number(customerId));
  }
}
