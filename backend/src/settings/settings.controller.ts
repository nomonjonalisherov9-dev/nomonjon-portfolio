import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { UpdateSiteSettingDto } from './dto/update-site-setting.dto';
import { SettingsService } from './settings.service';

@ApiTags('Settings & Dashboard')
@Controller('settings')
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get()
  @ApiOperation({ summary: 'Ommaviy sayt sozlamalari, Hero, Kontaktlar va SEO' })
  getPublicSettings() {
    return this.settingsService.getPublicSettings();
  }

  @Get('admin')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'To\'liq sayt sozlamalari Telegram Bot bilan (Faqat ADMIN)' })
  getAdminSettings() {
    return this.settingsService.getAdminSettings();
  }

  @Patch()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Sayt sozlamalarini yangilash (Faqat ADMIN)' })
  updateSettings(@Body() dto: UpdateSiteSettingDto) {
    return this.settingsService.updateSettings(dto);
  }

  @Get('dashboard')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Admin panel Dashboard statistikasi' })
  getDashboardStats() {
    return this.settingsService.getDashboardStats();
  }
}
