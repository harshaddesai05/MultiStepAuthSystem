
import {
  Controller,
  Get,
  Req,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from './jwt-auth.guard.js';

@Controller('auth')
export class AuthController {

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  getProfile(@Req() req: any) {
    return {
      success: true,
      message: 'Protected Profile Access Successful',
      data: req.user,
    };
  }
}
