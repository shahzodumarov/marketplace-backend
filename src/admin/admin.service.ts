import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async getDashboardStats() {
    const [sellers, customers, products, orders, payments] = await Promise.all([
      this.prisma.saller.count(),
      this.prisma.customer.count(),
      this.prisma.product.count(),
      this.prisma.order.count(),
      this.prisma.payment.findMany({ where: { status: 'PAID' } }),
    ]);

    const totalRevenue = payments.reduce(() => 0, 0);
    const pendingOrders = await this.prisma.order.count({ where: { status: 'PENDING' } });
    const pendingSellers = await this.prisma.saller.count({ where: { is_active: false } });

    return {
      sellers,
      customers,
      products,
      orders,
      pending_orders: pendingOrders,
      pending_sellers: pendingSellers,
    };
  }

  async createAdmin(data: { full_name: string; username: string; password: string; role?: string }) {
    const exists = await this.prisma.admin.findUnique({ where: { username: data.username } });
    if (exists) throw new ConflictException('Username already taken');
    const hashed = await bcrypt.hash(data.password, 10);
    return this.prisma.admin.create({
      data: { ...data, password: hashed, role: (data.role as any) ?? 'ADMIN' },
      select: { id: true, username: true, full_name: true, role: true },
    });
  }

  async findAllAdmins() {
    return this.prisma.admin.findMany({
      select: { id: true, full_name: true, username: true, role: true, is_active: true, createdAt: true },
    });
  }
}
