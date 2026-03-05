import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePaymentDto, UpdatePaymentStatusDto } from './dto/create-payment.dto';

@Injectable()
export class PaymentService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreatePaymentDto) {
    const order = await this.prisma.order.findUnique({ where: { id: BigInt(dto.order_id) } });
    if (!order) throw new NotFoundException('Order not found');

    const existing = await this.prisma.payment.findUnique({ where: { order_id: BigInt(dto.order_id) } });
    if (existing) throw new ConflictException('Payment already exists for this order');

    const payment = await this.prisma.payment.create({
      data: {
        order_id: BigInt(dto.order_id),
        type: dto.type as any,
        status: 'PAID',
      },
    });

    await this.prisma.order.update({
      where: { id: BigInt(dto.order_id) },
      data: { status: 'PROCESSING' },
    });

    return payment;
  }

  async findAll() {
    return this.prisma.payment.findMany({
      include: { order: { include: { customer: { select: { id: true, full_name: true } } } } },
      orderBy: { date: 'desc' },
    });
  }

  async updateStatus(id: number, dto: UpdatePaymentStatusDto) {
    const payment = await this.prisma.payment.findUnique({ where: { id: BigInt(id) } });
    if (!payment) throw new NotFoundException('Payment not found');
    return this.prisma.payment.update({ where: { id: BigInt(id) }, data: { status: dto.status as any } });
  }
}
