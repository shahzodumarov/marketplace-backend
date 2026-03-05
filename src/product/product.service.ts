import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto, UpdateProductDto } from './dto/create-product.dto';

@Injectable()
export class ProductService {
  constructor(private prisma: PrismaService) {}

  async findAll(categoryId?: number) {
    return this.prisma.product.findMany({
      where: categoryId ? { category_id: BigInt(categoryId) } : undefined,
      include: { images: true, category: true, saller: { select: { id: true, company_name: true } } },
    });
  }

  async findOne(id: number) {
    const product = await this.prisma.product.findUnique({
      where: { id: BigInt(id) },
      include: { images: true, category: true, saller: { select: { id: true, company_name: true, address: true } } },
    });
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async findBySeller(sellerId: number) {
    return this.prisma.product.findMany({
      where: { saller_id: BigInt(sellerId) },
      include: { images: true, category: true },
    });
  }

  async create(dto: CreateProductDto, sellerId: number) {
    return this.prisma.product.create({
      data: {
        name: dto.name,
        description: dto.description,
        price: dto.price,
        quantity: dto.quantity,
        saller_id: BigInt(sellerId),
        category_id: BigInt(dto.category_id),
      },
      include: { images: true, category: true },
    });
  }

  async update(id: number, dto: UpdateProductDto, sellerId: number) {
    const product = await this.findOne(id);
    if (product.saller_id !== BigInt(sellerId)) throw new ForbiddenException('Not your product');
    return this.prisma.product.update({
      where: { id: BigInt(id) },
      data: {
        ...dto,
        ...(dto.category_id ? { category_id: BigInt(dto.category_id) } : {}),
      },
    });
  }

  async remove(id: number, sellerId: number) {
    const product = await this.findOne(id);
    if (product.saller_id !== BigInt(sellerId)) throw new ForbiddenException('Not your product');
    return this.prisma.product.delete({ where: { id: BigInt(id) } });
  }

  async addImage(productId: number, imageUrl: string, sellerId: number) {
    const product = await this.findOne(productId);
    if (product.saller_id !== BigInt(sellerId)) throw new ForbiddenException('Not your product');
    return this.prisma.imagesOfProduct.create({
      data: { product_id: BigInt(productId), image_url: imageUrl },
    });
  }

  async removeImage(imageId: number) {
    return this.prisma.imagesOfProduct.delete({ where: { id: BigInt(imageId) } });
  }
}
