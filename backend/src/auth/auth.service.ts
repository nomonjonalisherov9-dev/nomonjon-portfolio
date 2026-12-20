import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { Response } from 'express';
import { PrismaService } from '../prisma/prisma.service';
import { ChangePasswordDto } from './dto/change-password.dto';
import { LoginDto } from './dto/login.dto';
import { JwtPayload } from './strategies/jwt.strategy';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  private getCookieOptions(maxAgeMs: number) {
    const secure = this.configService.get<string>('COOKIE_SECURE') === 'true';
    const sameSiteRaw = this.configService.get<string>('COOKIE_SAME_SITE', 'lax');
    const sameSite = (['lax', 'strict', 'none'].includes(sameSiteRaw)
      ? sameSiteRaw
      : 'lax') as 'lax' | 'strict' | 'none';

    return {
      httpOnly: true,
      secure,
      sameSite,
      path: '/',
      maxAge: maxAgeMs,
    };
  }

  private async issueTokensAndSetCookies(
    user: { id: string; email: string; role: string },
    res: Response,
  ) {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const accessSecret = this.configService.get<string>(
      'JWT_ACCESS_SECRET',
      'dev-access-secret',
    );
    const refreshSecret = this.configService.get<string>(
      'JWT_REFRESH_SECRET',
      'dev-refresh-secret',
    );
    const accessExpiresIn = this.configService.get<string>(
      'JWT_ACCESS_EXPIRES_IN',
      '15m',
    );
    const refreshExpiresIn = this.configService.get<string>(
      'JWT_REFRESH_EXPIRES_IN',
      '7d',
    );

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: accessSecret,
        expiresIn: accessExpiresIn,
      }),
      this.jwtService.signAsync(payload, {
        secret: refreshSecret,
        expiresIn: refreshExpiresIn,
      }),
    ]);

    const refreshTokenHash = await bcrypt.hash(refreshToken, 10);
    await this.prisma.user.update({
      where: { id: user.id },
      data: { refreshTokenHash },
    });

    res.cookie('access_token', accessToken, this.getCookieOptions(15 * 60 * 1000));
    res.cookie(
      'refresh_token',
      refreshToken,
      this.getCookieOptions(7 * 24 * 60 * 60 * 1000),
    );
  }

  private clearAuthCookies(res: Response) {
    const baseOpts = this.getCookieOptions(0);
    res.clearCookie('access_token', { ...baseOpts, maxAge: undefined });
    res.clearCookie('refresh_token', { ...baseOpts, maxAge: undefined });
  }

  async login(dto: LoginDto, res: Response) {
    const activeUsers = await this.prisma.user.findMany({
      where: { isActive: true },
    });

    let matchedUser: (typeof activeUsers)[number] | null = null;
    for (const candidate of activeUsers) {
      const ok = await bcrypt.compare(dto.password, candidate.passwordHash);
      if (ok) {
        matchedUser = candidate;
        break;
      }
    }

    if (!matchedUser) {
      throw new UnauthorizedException("Parol noto'g'ri");
    }

    await this.issueTokensAndSetCookies(matchedUser, res);

    return {
      user: {
        id: matchedUser.id,
        email: matchedUser.email,
        name: matchedUser.name,
        role: matchedUser.role,
        mustChangePassword: matchedUser.mustChangePassword,
      },
    };
  }

  async refresh(refreshToken: string | undefined, res: Response) {
    if (!refreshToken) {
      throw new UnauthorizedException('Refresh token topilmadi');
    }

    const refreshSecret = this.configService.get<string>(
      'JWT_REFRESH_SECRET',
      'dev-refresh-secret',
    );

    let payload: JwtPayload;
    try {
      payload = await this.jwtService.verifyAsync<JwtPayload>(refreshToken, {
        secret: refreshSecret,
      });
    } catch {
      this.clearAuthCookies(res);
      throw new UnauthorizedException('Refresh token yaroqsiz yoki muddati tugagan');
    }

    const user = await this.prisma.user.findUnique({
      where: { id: payload.sub },
    });

    if (!user || !user.isActive || !user.refreshTokenHash) {
      this.clearAuthCookies(res);
      throw new UnauthorizedException('Sessiya bekor qilingan');
    }

    const isTokenMatch = await bcrypt.compare(refreshToken, user.refreshTokenHash);
    if (!isTokenMatch) {
      // Token qayta ishlatishga urinish — xavfsizlik uchun barcha sessiyani tozalash
      await this.prisma.user.update({
        where: { id: user.id },
        data: { refreshTokenHash: null },
      });
      this.clearAuthCookies(res);
      throw new UnauthorizedException('Sessiya xavfsizlik sababli yopildi');
    }

    await this.issueTokensAndSetCookies(user, res);

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        mustChangePassword: user.mustChangePassword,
      },
    };
  }

  async logout(userId: string | undefined, res: Response) {
    if (userId) {
      await this.prisma.user.updateMany({
        where: { id: userId },
        data: { refreshTokenHash: null },
      });
    }
    this.clearAuthCookies(res);
    return { message: 'Tizimdan muvaffaqiyatli chiqildi' };
  }

  async changePassword(userId: string, dto: ChangePasswordDto, res: Response) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new UnauthorizedException('Foydalanuvchi topilmadi');
    }

    const isCurrentValid = await bcrypt.compare(
      dto.currentPassword,
      user.passwordHash,
    );
    if (!isCurrentValid) {
      throw new BadRequestException("Joriy parol noto'g'ri");
    }

    if (dto.currentPassword === dto.newPassword) {
      throw new BadRequestException("Yangi parol joriy paroldan farq qilishi kerak");
    }

    const newHash = await bcrypt.hash(dto.newPassword, 12);
    const updatedUser = await this.prisma.user.update({
      where: { id: userId },
      data: {
        passwordHash: newHash,
        mustChangePassword: false,
        refreshTokenHash: null,
      },
    });

    // Eski sessiyalarni bekor qilib, joriy brauzerga yangi tokenlar berish
    await this.issueTokensAndSetCookies(updatedUser, res);

    return {
      message: "Parol muvaffaqiyatli o'zgartirildi",
      user: {
        id: updatedUser.id,
        email: updatedUser.email,
        name: updatedUser.name,
        role: updatedUser.role,
        mustChangePassword: updatedUser.mustChangePassword,
      },
    };
  }
}
