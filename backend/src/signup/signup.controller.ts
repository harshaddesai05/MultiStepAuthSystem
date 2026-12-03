
import { Controller, Post, Body } from '@nestjs/common';
import { SignupService } from './signup.service.js';
import { CreateSignupDto } from './dto/create-signup.dto.js';

@Controller('signup')
export class SignupController {
  constructor(private readonly signupService: SignupService) {}

  @Post()
  async createSignup(@Body() dto: CreateSignupDto) {
    return this.signupService.createSignup(dto);
  }
}
