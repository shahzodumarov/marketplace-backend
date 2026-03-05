import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class CustomerService {
  constructor(private prisma: PrismaService) {}

  async getProfile(customerId: number) {
    const customer = await this.prisma.customer.findUnique({
      where: { id: BigInt(customerId) },
      select: { id: true, full_name: true, phone_number: true, image_url: true, address: true, createdAt: true },
    });
    if (!customer) throw new NotFoundException('Customer not found');
    return customer;
  }

  async updateProfile(customerId: number, data: any) {
    if (data.password) data.password = await bcrypt.hash(data.password, 10);
    return this.prisma.customer.update({
      where: { id: BigInt(customerId) },
      data,
      select: { id: true, full_name: true, phone_number: true },
    });
  }

  async getCards(customerId: number) {
    return this.prisma.cardsOfCustomer.findMany({
      where: { customer_id: BigInt(customerId) },
    });
  }

  async addCard(customerId: number, data: { card_number: string; expire_date: string }) {
    return this.prisma.cardsOfCustomer.create({
      data: { ...data, customer_id: BigInt(customerId) },
    });
  }

  async removeCard(cardId: number, customerId: number) {
    const card = await this.prisma.cardsOfCustomer.findFirst({
      where: { id: BigInt(cardId), customer_id: BigInt(customerId) },
    });
    if (!card) throw new NotFoundException('Card not found');
    return this.prisma.cardsOfCustomer.delete({ where: { id: BigInt(cardId) } });
  }

  // Admin methods
  async findAll() {
    return this.prisma.customer.findMany({
      select: {
        id: true, full_name: true, phone_number: true, image_url: true,
        address: true, createdAt: true, _count: { select: { orders: true } },
      },
    });
  }
}
