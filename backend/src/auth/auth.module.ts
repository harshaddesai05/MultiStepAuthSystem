
import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './jwt.strategy.js';
import { JwtAuthGuard } from './jwt-auth.guard.js';
import { AuthController } from './auth.controller.js';

@Module({
  imports: [
    PassportModule.register({
      defaultStrategy: 'jwt',
    }),
  ],
  providers: [
    JwtStrategy,
    JwtAuthGuard,
  ],
  exports: [
    PassportModule,
    JwtAuthGuard,
  ],
  controllers: [AuthController],
})
export class AuthModule {}
