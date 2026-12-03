
import { Controller, Post, Body } from '@nestjs/common';
import { LoginService } from './login.service.js';
import { LoginDto } from './dto/login.dto.js';

@Controller('login')
export class LoginController {
  constructor(
    private readonly loginService: LoginService,
  ) {}

  @Post()
  async login(@Body() loginDto: LoginDto) {
    return this.loginService.login(loginDto);
  }
}
