import { Body, Controller, Post, Req, Res } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Request, Response } from 'express';
import { Throttle } from '@nestjs/throttler';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @ApiOperation({ summary: 'Talaba hisobini yaratish' })
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @ApiOperation({ summary: 'Tizimga kirish' })
  async login(@Body() dto: LoginDto, @Res({ passthrough: true }) response: Response) {
    const tokens = await this.authService.login(dto);
    this.setCookies(response, tokens);
    return { accessToken: tokens.accessToken, tokenType: 'Bearer', user: tokens.user };
  }

  @Post('refresh')
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @ApiOperation({ summary: 'Kirish tokenlarini yangilash' })
  async refresh(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    const tokens = await this.authService.refresh(request.cookies?.talaba_refresh ?? '');
    this.setCookies(response, tokens);
    return { accessToken: tokens.accessToken, tokenType: 'Bearer', user: tokens.user };
  }

  @Post('logout')
  @ApiOperation({ summary: 'Tizimdan chiqish' })
  async logout(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    await this.authService.logout(request.cookies?.talaba_refresh);
    this.clearCookies(response);
    return { message: 'Tizimdan chiqildi' };
  }

  private setCookies(response: Response, tokens: { accessToken: string; refreshToken: string }) {
    const secure = process.env.NODE_ENV === 'production';
    const options = { httpOnly: true, secure, sameSite: 'lax' as const, path: '/api/v1' };
    response.cookie('talaba_access', tokens.accessToken, { ...options, maxAge: 15 * 60 * 1000 });
    response.cookie('talaba_refresh', tokens.refreshToken, {
      ...options,
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });
  }

  private clearCookies(response: Response) {
    const secure = process.env.NODE_ENV === 'production';
    const options = { httpOnly: true, secure, sameSite: 'lax' as const, path: '/api/v1' };
    response.clearCookie('talaba_access', options);
    response.clearCookie('talaba_refresh', options);
  }
}
