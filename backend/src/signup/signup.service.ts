
import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateSignupDto } from './dto/create-signup.dto.js';
import { Gender as PrismaGender } from '../../generated/prisma/client.js';
import * as bcrypt from 'bcrypt';

@Injectable()
export class SignupService {
  constructor(private readonly prisma: PrismaService) {}

  async createSignup(dto: CreateSignupDto) {
    // Check if email already exists
    const existingUser = await this.prisma.user.findUnique({
      where: {
        email: dto.email,
      },
    });

    if (existingUser) {
      throw new ConflictException('Email is already registered');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(dto.password, 12);

    // Create user in PostgreSQL
    const user = await this.prisma.user.create({
      data: {
        fullName: dto.fullName,
        email: dto.email,
        mobile: dto.mobile,
        dateOfBirth: new Date(dto.dateOfBirth),
        gender: dto.gender as PrismaGender,
        password: hashedPassword,
      },
      select: {
        id: true,
        fullName: true,
        email: true,
        mobile: true,
        dateOfBirth: true,
        gender: true,
        status: true,
        isVerified: true,
        createdAt: true,
      },
    });

    return {
      success: true,
      message: 'Personal information registered successfully',
      data: user,
    };
  }
}
