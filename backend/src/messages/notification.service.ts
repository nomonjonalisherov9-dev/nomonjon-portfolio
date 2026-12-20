import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ContactMessage } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

/**
 * Yangi bog'lanish xabari kelganda Telegram Bot'ga yuboradi.
 * Avval Admin Panelda (SiteSetting) saqlangan token va chat ID ni oladi,
 * agar bo'sh bo'lsa .env dagi qiymatlarga qaraydi.
 */
@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);

  constructor(
    private readonly configService: ConfigService,
    private readonly prisma: PrismaService,
  ) {}

  async notifyNewMessage(msg: ContactMessage): Promise<void> {
    const setting = await this.prisma.siteSetting
      .findUnique({
        where: { id: 'default' },
        select: { telegramBotToken: true, telegramChatId: true },
      })
      .catch(() => null);

    const botToken =
      setting?.telegramBotToken?.trim() ||
      this.configService.get<string>('TELEGRAM_BOT_TOKEN')?.trim();
    const chatId =
      setting?.telegramChatId?.trim() ||
      this.configService.get<string>('TELEGRAM_CHAT_ID')?.trim();

    if (!botToken || !chatId) {
      return;
    }

    const escapeHtml = (str: string) =>
      str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    const text = [
      '📩 <b>Yangi xabar (Portfolio saytdan)</b>',
      '',
      `👤 <b>Ism:</b> ${escapeHtml(msg.name)}`,
      msg.phone ? `📞 <b>Telefon:</b> ${escapeHtml(msg.phone)}` : null,
      `✈️ <b>Telegram / Email:</b> ${escapeHtml(msg.email)}`,
      '',
      `💬 <b>Xabar:</b>\n${escapeHtml(msg.message)}`,
    ]
      .filter((line) => line !== null)
      .join('\n');

    try {
      const response = await fetch(
        `https://api.telegram.org/bot${botToken}/sendMessage`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text,
            parse_mode: 'HTML',
          }),
        },
      );

      if (!response.ok) {
        this.logger.warn(
          `Telegram xabarnoma yuborishda xatolik: ${response.status}`,
        );
      }
    } catch (error) {
      this.logger.warn(
        `Telegram xabarnoma yuborib bo'lmadi: ${(error as Error).message}`,
      );
    }
  }
}
