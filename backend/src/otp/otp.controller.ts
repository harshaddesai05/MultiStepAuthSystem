
import {
  Controller,
  Post,
  Param,
  Body,
} from '@nestjs/common';

import { OtpService } from './otp.service.js';

@Controller('otp')
export class OtpController {
  constructor(
    private readonly otpService: OtpService,
  ) {}

  // Send OTP API
  @Post('send/:userId')
  async sendOtp(
    @Param('userId') userId: string,
  ) {
    return this.otpService.generateAndSendOtp(userId);
  }

  // Verify OTP API
  @Post('verify/:userId')
  async verifyOtp(
    @Param('userId') userId: string,
    @Body('otp') otp: string,
  ) {
    return this.otpService.verifyOtp(userId, otp);
  }

  // Resend OTP API
  @Post('resend/:userId')
  async resendOtp(
    @Param('userId') userId: string,
  ) {
    return this.otpService.generateAndSendOtp(userId);
  }
}
