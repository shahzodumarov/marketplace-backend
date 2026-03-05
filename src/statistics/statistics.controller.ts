import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { StatisticsService } from './statistics.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums';

@ApiTags('Statistics')
@Controller('statistics')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN, Role.SUPER_ADMIN)
@ApiBearerAuth('JWT')
export class StatisticsController {
  constructor(private readonly service: StatisticsService) {}

  @Get('dashboard')
  @ApiOperation({ summary: '[Admin] Dashboard umumiy ko\'rsatkichlar' })
  getDashboard() {
    return this.service.getAdminDashboard();
  }

  @Get('orders/chart')
  @ApiOperation({ summary: '[Admin] Kunlik buyurtmalar grafigi' })
  @ApiQuery({ name: 'days', required: false })
  getOrdersChart(@Query('days') days?: string) {
    return this.service.getOrdersChart(days ? Number(days) : 30);
  }

  @Get('categories')
  @ApiOperation({ summary: '[Admin] Kategoriyalar statistikasi' })
  getCategoryStats() {
    return this.service.getCategoryStats();
  }
}