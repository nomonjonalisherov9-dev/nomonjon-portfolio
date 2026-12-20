import { Injectable, NotFoundException } from '@nestjs/common';
import { MessageStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMessageDto, UpdateMessageStatusDto } from './dto/message.dto';
import { NotificationService } from './notification.service';

@Injectable()
export class MessagesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notificationService: NotificationService,
  ) {}

  async create(dto: CreateMessageDto, ipAddress?: string) {
    // Honeypot spam tekshiruvi: bot yashirin maydonni to'ldirgan bo'lsa jim qabul qilamiz
    if (dto.website && dto.website.trim().length > 0) {
      return { message: 'Xabaringiz muvaffaqiyatli yuborildi' };
    }

    const created = await this.prisma.contactMessage.create({
      data: {
        name: dto.name.trim(),
        email: dto.email.trim().toLowerCase(),
        phone: dto.phone?.trim() || null,
        message: dto.message.trim(),
        status: MessageStatus.NEW,
        ipAddress: ipAddress || null,
      },
    });

    // Vercel Serverless'da konteyner yopilib qolmasligi uchun await bilan kutamiz (~300ms)
    await this.notificationService.notifyNewMessage(created);

    return {
      id: created.id,
      message: 'Xabaringiz muvaffaqiyatli yuborildi',
    };
  }

  findAll(status?: MessageStatus) {
    return this.prisma.contactMessage.findMany({
      where: status ? { status } : undefined,
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateStatus(id: string, dto: UpdateMessageStatusDto) {
    const existing = await this.prisma.contactMessage.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Xabar topilmadi');
    }

    return this.prisma.contactMessage.update({
      where: { id },
      data: { status: dto.status },
    });
  }

  async remove(id: string) {
    const existing = await this.prisma.contactMessage.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Xabar topilmadi');
    }

    await this.prisma.contactMessage.delete({ where: { id } });
    return { message: "Xabar o'chirildi" };
  }
}
