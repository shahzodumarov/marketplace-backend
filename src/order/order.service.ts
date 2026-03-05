import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto, UpdateOrderStatusDto } from './dto/create-order.dto';

@Injectable()
export class OrderService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateOrderDto, customerId: number) {
    const order = await this.prisma.order.create({
      data: {
        customer_id: BigInt(customerId),
        addresss: dto.addresss,
        order_items: {
          create: dto.items.map(item => ({
            product_id: BigInt(item.product_id),
            amount: item.amount,
          })),
        },
      },
      include: { order_items: { include: { product: true } } },
    });
    return order;
  }

  async findAllByCustomer(customerId: number) {
    return this.prisma.order.findMany({
      where: { customer_id: BigInt(customerId) },
      include: {
        order_items: { include: { product: { include: { images: true } } } },
        payment: true,
      },
      orderBy: { date: 'desc' },
    });
  }

  async findOne(id: number, userId: number, role: string) {
    const order = await this.prisma.order.findUnique({
      where: { id: BigInt(id) },
      include: {
        customer: { select: { id: true, full_name: true, phone_number: true } },
        order_items: { include: { product: { include: { images: true, saller: true } } } },
        payment: true,
      },
    });
    if (!order) throw new NotFoundException('Order not found');
    if (role === 'CUSTOMER' && order.customer_id !== BigInt(userId)) {
      throw new ForbiddenException('Not your order');
    }
    return order;
  }

  async findAll() {
    return this.prisma.order.findMany({
      include: {
        customer: { select: { id: true, full_name: true, phone_number: true } },
        order_items: true,
        payment: true,
      },
      orderBy: { date: 'desc' },
    });
  }

  async updateStatus(id: number, dto: UpdateOrderStatusDto) {
    const order = await this.prisma.order.findUnique({ where: { id: BigInt(id) } });
    if (!order) throw new NotFoundException('Order not found');
    return this.prisma.order.update({
      where: { id: BigInt(id) },
      data: { status: dto.status as any },
    });
  }

  async cancelOrder(id: number, customerId: number) {
    const order = await this.findOne(id, customerId, 'CUSTOMER');
    if (order.status !== 'PENDING') throw new ForbiddenException('Cannot cancel non-pending order');
    return this.prisma.order.update({
      where: { id: BigInt(id) },
      data: { status: 'CANCELLED' },
    });
  }
}
