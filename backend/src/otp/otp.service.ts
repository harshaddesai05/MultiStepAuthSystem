
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import * as nodemailer from 'nodemailer';
import { randomInt } from 'crypto';

@Injectable()
export class OtpService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  // Gmail Configuration
  private transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  // =====================================
  // 1. GENERATE AND SEND OTP
  // =====================================

  async generateAndSendOtp(userId: string) {

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user.isVerified) {
      throw new BadRequestException('Email already verified');
    }

    // Generate 6 Digit OTP
    const otp = randomInt(100000, 1000000).toString();

    // OTP Expiry - 5 Minutes
    const expiresAt = new Date(
      Date.now() + 5 * 60 * 1000,
    );

    // Invalidate Previous OTP
    await this.prisma.otp.updateMany({
      where: {
        userId,
        isUsed: false,
      },
      data: {
        isUsed: true,
      },
    });

    // Save OTP in Database
    await this.prisma.otp.create({
      data: {
        userId,
        otp,
        expiresAt,
      },
    });

    // Send Professional OTP Email
    await this.transporter.sendMail({
      from: {
        name: 'G Mark Software Pvt. Ltd.',
        address: process.env.EMAIL_USER || '',
      },

      to: user.email,

      subject: 'G Mark Software | Employee Email Verification',

      text: `Hello ${user.fullName},

Welcome to G Mark Software Pvt. Ltd.

Your Email Verification OTP is: ${otp}

This OTP is valid for 5 minutes.

Please do not share this OTP with anyone.

Regards,
G Mark Software Pvt. Ltd.
Employee Management Team`,

      html: `
        <div style="background-color:#f3f6fb;padding:30px;font-family:Arial,sans-serif;">
          <div style="max-width:600px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">

            <div style="background:#173b70;padding:25px;text-align:center;color:white;">
              <h1 style="margin:0;font-size:25px;">
                G MARK SOFTWARE
              </h1>

              <p style="margin:7px 0 0;font-size:13px;letter-spacing:2px;">
                PRIVATE LIMITED
              </p>

              <p style="margin:12px 0 0;font-size:12px;">
                EMPLOYEE MANAGEMENT PORTAL
              </p>
            </div>

            <div style="padding:30px;">

              <h2 style="color:#173b70;">
                Email Verification
              </h2>

              <p>
                Hello <strong>${user.fullName}</strong>,
              </p>

              <p>
                Welcome to G Mark Software Pvt. Ltd.
                Please use the OTP below to verify your employee account.
              </p>

              <div style="background:#f0f5ff;padding:22px;text-align:center;border-radius:10px;margin:25px 0;">

                <p style="margin:0;color:#555;font-size:14px;">
                  YOUR VERIFICATION OTP
                </p>

                <h1 style="color:#173b70;letter-spacing:10px;font-size:34px;margin:12px 0;">
                  ${otp}
                </h1>

                <p style="margin:0;color:#777;font-size:12px;">
                  Valid for 5 minutes
                </p>

              </div>

              <p style="color:#555;font-size:14px;">
                For security reasons, please do not share this OTP with anyone.
              </p>

              <p style="margin-top:30px;">
                Regards,<br/>
                <strong style="color:#173b70;">
                  G Mark Software Pvt. Ltd.
                </strong>
                <br/>
                Employee Management Team
              </p>

            </div>

            <div style="background:#f3f6fb;padding:15px;text-align:center;color:#777;font-size:11px;">

              This is an automated email.
              Please do not reply to this message.

              <br/><br/>

              © 2026 G Mark Software Pvt. Ltd. All Rights Reserved.

            </div>

          </div>
        </div>
      `,
    });

    return {
      success: true,
      message: 'OTP sent successfully to your email',
    };
  }

  // =====================================
  // 2. VERIFY OTP
  // =====================================

  async verifyOtp(
    userId: string,
    enteredOtp: string,
  ) {

    // Find User
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user.isVerified) {
      throw new BadRequestException('Email already verified');
    }

    // Find Latest Unused OTP
    const otpRecord = await this.prisma.otp.findFirst({
      where: {
        userId,
        isUsed: false,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    if (!otpRecord) {
      throw new BadRequestException(
        'OTP not found. Please request a new OTP',
      );
    }

    // Check Maximum Attempts
    if (otpRecord.attempts >= 5) {
      throw new BadRequestException(
        'Maximum OTP attempts exceeded. Please request a new OTP',
      );
    }

    // Check OTP Expiry
    if (otpRecord.expiresAt < new Date()) {

      await this.prisma.otp.update({
        where: { id: otpRecord.id },
        data: { isUsed: true },
      });

      throw new BadRequestException(
        'OTP expired. Please request a new OTP',
      );
    }

    // Check Entered OTP
    if (otpRecord.otp !== enteredOtp) {

      await this.prisma.otp.update({
        where: { id: otpRecord.id },
        data: {
          attempts: {
            increment: 1,
          },
        },
      });

      throw new BadRequestException('Invalid OTP');
    }

    // Mark OTP as Used
    await this.prisma.otp.update({
      where: { id: otpRecord.id },
      data: {
        isUsed: true,
      },
    });

    // Activate User Account
    const updatedUser = await this.prisma.user.update({
      where: { id: userId },
      data: {
        isVerified: true,
        status: 'ACTIVE',
      },
      select: {
        id: true,
        fullName: true,
        email: true,
        isVerified: true,
        status: true,
      },
    });

    return {
      success: true,
      message: 'Email verified successfully. Account activated!',
      data: updatedUser,
    };
  }
}
