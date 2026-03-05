import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StatisticsService {
  constructor(private prisma: PrismaService) {}

  async getAdminDashboard() {
    const [
      totalCustomers,
      totalSellers,
      pendingSellers,
      totalProducts,
      totalOrders,
      ordersByStatus,
      recentOrders,
      topSellers,
    ] = await Promise.all([
      this.prisma.customer.count(),
      this.prisma.saller.count({ where: { is_active: true } }),
      this.prisma.saller.count({ where: { is_active: false } }),
      this.prisma.product.count(),
      this.prisma.order.count(),
      this.prisma.order.groupBy({
        by: ['status'],
        _count: true,
      }),
      this.prisma.order.findMany({
        take: 10,
        orderBy: { date: 'desc' },
        include: {
          customer: { select: { full_name: true, phone_number: true } },
          payment: { select: { status: true, type: true } },
        },
      }),
      this.prisma.saller.findMany({
        take: 5,
        select: {
          id: true, company_name: true, full_name: true,
          _count: { select: { products: true } },
        },
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    return {
      overview: {
        totalCustomers,
        totalSellers,
        pendingSellers,
        totalProducts,
        totalOrders,
      },
      ordersByStatus: ordersByStatus.reduce((acc, item) => {
        acc[item.status] = item._count;
        return acc;
      }, {} as Record<string, number>),
      recentOrders,
      topSellers,
    };
  }

  async getOrdersChart(days: number = 30) {
    const start = new Date();
    start.setDate(start.getDate() - days);

    const orders = await this.prisma.order.findMany({
      where: { date: { gte: start } },
      select: { date: true, status: true },
    });

    const daily: Record<string, { count: number }> = {};
    for (const order of orders) {
      const key = order.date.toISOString().split('T')[0];
      if (!daily[key]) daily[key] = { count: 0 };
      daily[key].count++;
    }

    return {
      days,
      data: Object.entries(daily)
        .map(([date, val]) => ({ date, ...val }))
        .sort((a, b) => a.date.localeCompare(b.date)),
    };
  }

  async getCategoryStats() {
    return this.prisma.category.findMany({
      include: { _count: { select: { products: true } } },
    });
  }
}