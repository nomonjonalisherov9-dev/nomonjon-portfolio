import { Injectable, NotFoundException } from '@nestjs/common';
import { MessageStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateSiteSettingDto } from './dto/update-site-setting.dto';

@Injectable()
export class SettingsService {
  constructor(private readonly prisma: PrismaService) {}

  async getPublicSettings() {
    const setting = await this.prisma.siteSetting.findUnique({
      where: { id: 'default' },
      select: {
        id: true,
        brandName: true,
        logoBadge: true,
        logoUrl: true,
        heroImageUrl: true,
        isAvailable: true,
        availabilityText: true,
        heroTitle: true,
        heroSubtitle: true,
        heroDescription: true,
        aboutTitle: true,
        aboutText: true,
        footerText: true,
        seoTitle: true,
        seoDescription: true,
        email: true,
        phone: true,
        telegramUrl: true,
        githubUrl: true,
        linkedinUrl: true,
        updatedAt: true,
      },
    });
    if (!setting) {
      throw new NotFoundException('Sayt sozlamalari topilmadi (seed ishga tushiring)');
    }
    return setting;
  }

  async getAdminSettings() {
    const setting = await this.prisma.siteSetting.findUnique({
      where: { id: 'default' },
    });
    if (!setting) {
      throw new NotFoundException('Sayt sozlamalari topilmadi (seed ishga tushiring)');
    }
    return setting;
  }

  async updateSettings(dto: UpdateSiteSettingDto) {
    const data: Prisma.SiteSettingUpdateInput = {
      ...(dto.brandName !== undefined && { brandName: dto.brandName }),
      ...(dto.logoBadge !== undefined && { logoBadge: dto.logoBadge }),
      ...(dto.logoUrl !== undefined && { logoUrl: dto.logoUrl }),
      ...(dto.heroImageUrl !== undefined && { heroImageUrl: dto.heroImageUrl }),
      ...(dto.isAvailable !== undefined && { isAvailable: dto.isAvailable }),
      ...(dto.availabilityText && {
        availabilityText: dto.availabilityText as unknown as Prisma.InputJsonValue,
      }),
      ...(dto.heroTitle && {
        heroTitle: dto.heroTitle as unknown as Prisma.InputJsonValue,
      }),
      ...(dto.heroSubtitle && {
        heroSubtitle: dto.heroSubtitle as unknown as Prisma.InputJsonValue,
      }),
      ...(dto.heroDescription && {
        heroDescription: dto.heroDescription as unknown as Prisma.InputJsonValue,
      }),
      ...(dto.aboutTitle && {
        aboutTitle: dto.aboutTitle as unknown as Prisma.InputJsonValue,
      }),
      ...(dto.aboutText && {
        aboutText: dto.aboutText as unknown as Prisma.InputJsonValue,
      }),
      ...(dto.footerText && {
        footerText: dto.footerText as unknown as Prisma.InputJsonValue,
      }),
      ...(dto.seoTitle && {
        seoTitle: dto.seoTitle as unknown as Prisma.InputJsonValue,
      }),
      ...(dto.seoDescription && {
        seoDescription: dto.seoDescription as unknown as Prisma.InputJsonValue,
      }),
      ...(dto.email !== undefined && { email: dto.email }),
      ...(dto.phone !== undefined && { phone: dto.phone }),
      ...(dto.telegramUrl !== undefined && { telegramUrl: dto.telegramUrl }),
      ...(dto.githubUrl !== undefined && { githubUrl: dto.githubUrl }),
      ...(dto.linkedinUrl !== undefined && { linkedinUrl: dto.linkedinUrl }),
      ...(dto.telegramBotToken !== undefined && {
        telegramBotToken: dto.telegramBotToken || null,
      }),
      ...(dto.telegramChatId !== undefined && {
        telegramChatId: dto.telegramChatId || null,
      }),
    };

    return this.prisma.siteSetting.update({
      where: { id: 'default' },
      data,
    });
  }

  async getDashboardStats() {
    const [
      projectsCount,
      servicesCount,
      technologiesCount,
      experiencesCount,
      unreadMessagesCount,
      totalMessagesCount,
      recentMessages,
    ] = await Promise.all([
      this.prisma.project.count(),
      this.prisma.service.count(),
      this.prisma.technology.count(),
      this.prisma.experience.count(),
      this.prisma.contactMessage.count({ where: { status: MessageStatus.NEW } }),
      this.prisma.contactMessage.count(),
      this.prisma.contactMessage.findMany({
        orderBy: { createdAt: 'desc' },
        take: 5,
      }),
    ]);

    return {
      stats: {
        projectsCount,
        servicesCount,
        technologiesCount,
        experiencesCount,
        unreadMessagesCount,
        totalMessagesCount,
      },
      recentMessages,
    };
  }
}
