import {
  Injectable, UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { AdminLoginDto, SellerLoginDto, CustomerLoginDto } from './dto/login.dto';
import { RegisterSellerDto, RegisterCustomerDto } from './dto/register.dto';

// Use require to avoid any module resolution issues
const bcrypt = require('bcrypt');

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
  ) {}

  private signToken(payload: object) {
    return this.jwt.sign(payload);
  }

  async adminLogin(dto: AdminLoginDto) {
    const admin = await this.prisma.admin.findUnique({
      where: { username: dto.username },
    });
    if (!admin) throw new UnauthorizedException('Invalid credentials');
    if (!admin.is_active) throw new UnauthorizedException('Account is disabled');

    const valid = await bcrypt.compare(String(dto.password), String(admin.password));
    if (!valid) throw new UnauthorizedException('Invalid credentials');

    const token = this.signToken({
      sub: admin.id.toString(),
      role: admin.role,
      username: admin.username,
    });
    return { access_token: token, user: { id: admin.id, username: admin.username, role: admin.role } };
  }

  async sellerRegister(dto: RegisterSellerDto) {
    const exists = await this.prisma.saller.findFirst({
      where: { OR: [{ email: dto.email }, { phone_number: dto.phone_number }, { company_stir: dto.company_stir }] },
    });
    if (exists) throw new ConflictException('Email, phone or STIR already exists');

    const hashed = await bcrypt.hash(dto.password, 10);
    const seller = await this.prisma.saller.create({
      data: { ...dto, password: hashed, is_active: false },
    });
    return { message: 'Registration successful. Wait for admin approval.', id: seller.id };
  }

  async sellerLogin(dto: SellerLoginDto) {
    const seller = await this.prisma.saller.findUnique({ where: { email: dto.email } });
    if (!seller) throw new UnauthorizedException('Invalid credentials');
    if (!seller.is_active) throw new UnauthorizedException('Account not approved yet');

    const valid = await bcrypt.compare(String(dto.password), String(seller.password));
    if (!valid) throw new UnauthorizedException('Invalid credentials');

    const token = this.signToken({ sub: seller.id.toString(), role: 'SELLER', email: seller.email });
    return { access_token: token, user: { id: seller.id, email: seller.email, company_name: seller.company_name } };
  }

  async customerRegister(dto: RegisterCustomerDto) {
    const exists = await this.prisma.customer.findUnique({
      where: { phone_number: dto.phone_number },
    });
    if (exists) throw new ConflictException('Phone number already registered');

    const hashed = await bcrypt.hash(dto.password, 10);
    const customer = await this.prisma.customer.create({
      data: { ...dto, password: hashed },
    });
    const token = this.signToken({ sub: customer.id.toString(), role: 'CUSTOMER', phone: customer.phone_number });
    return { access_token: token, user: { id: customer.id, full_name: customer.full_name } };
  }

  async customerLogin(dto: CustomerLoginDto) {
    const customer = await this.prisma.customer.findUnique({
      where: { phone_number: dto.phone_number },
    });
    if (!customer) throw new UnauthorizedException('Invalid credentials');

    const valid = await bcrypt.compare(String(dto.password), String(customer.password));
    if (!valid) throw new UnauthorizedException('Invalid credentials');

    const token = this.signToken({ sub: customer.id.toString(), role: 'CUSTOMER', phone: customer.phone_number });
    return { access_token: token, user: { id: customer.id, full_name: customer.full_name } };
  }
}