import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class SellerService {
  constructor(private prisma: PrismaService) {}

  async getProfile(sellerId: number) {
    const seller = await this.prisma.saller.findUnique({
      where: { id: BigInt(sellerId) },
      select: {
        id: true, full_name: true, email: true, phone_number: true,
        image_url: true, company_name: true, company_stir: true,
        e_imzo: true, address: true, is_active: true, createdAt: true,
        _count: { select: { products: true } },
      },
    });
    if (!seller) throw new NotFoundException('Seller not found');
    return seller;
  }

  async updateProfile(sellerId: number, data: any) {
    if (data.password) {
      data.password = await bcrypt.hash(data.password, 10);
    }
    return this.prisma.saller.update({
      where: { id: BigInt(sellerId) },
      data,
      select: { id: true, full_name: true, email: true, company_name: true },
    });
  }

  async getMyOrders(sellerId: number) {
    return this.prisma.orderItem.findMany({
      where: { product: { saller_id: BigInt(sellerId) } },
      include: {
        product: { include: { images: true } },
        order: {
          include: { customer: { select: { full_name: true, phone_number: true } }, payment: true },
        },
      },
      orderBy: { order: { date: 'desc' } },
    });
  }

  async getStats(sellerId: number) {
    const products = await this.prisma.product.count({ where: { saller_id: BigInt(sellerId) } });
    const orderItems = await this.prisma.orderItem.findMany({
      where: { product: { saller_id: BigInt(sellerId) }, order: { status: { not: 'CANCELLED' } } },
      include: { product: { select: { price: true } } },
    });
    const revenue = orderItems.reduce((sum, item) => sum + Number(item.product.price) * item.amount, 0);
    return { total_products: products, total_orders: orderItems.length, total_revenue: revenue };
  }

  // Admin methods
  async findAll() {
    return this.prisma.saller.findMany({
      select: {
        id: true, full_name: true, email: true, phone_number: true,
        company_name: true, is_active: true, createdAt: true,
        _count: { select: { products: true } },
      },
    });
  }

  async toggleActive(id: number, is_active: boolean) {
    const seller = await this.prisma.saller.findUnique({ where: { id: BigInt(id) } });
    if (!seller) throw new NotFoundException('Seller not found');
    return this.prisma.saller.update({ where: { id: BigInt(id) }, data: { is_active } });
  }
}
