import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name || '').trim();
    const phone = String(body.phone || '').trim();
    const contact = String(body.contact || body.email || '').trim();
    const message = String(body.message || '').trim();
    const website = String(body.website || '').trim();

    if (website.length > 0) {
      return NextResponse.json({ ok: true, message: 'Yuborildi' });
    }

    if (!name || !phone || !contact || !message) {
      return NextResponse.json(
        { message: "Barcha majburiy maydonlarni to'ldiring" },
        { status: 400 },
      );
    }

    // 1. Avval NestJS Backend orqali DB'ga saqlash (Backend o'zi Admin Panelda saqlangan Telegram Bot'ga yuboradi!)
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
    let dbSaved = false;
    try {
      const dbRes = await fetch(`${apiBase}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email: contact,
          phone,
          message,
        }),
      });
      if (dbRes.ok) {
        dbSaved = true;
        return NextResponse.json({
          ok: true,
          dbSaved: true,
          message: 'Xabaringiz muvaffaqiyatli yuborildi!',
        });
      }
    } catch {
      // Backend o'chiq bo'lsa pastdagi fallback Telegram orqali yuboramiz
    }

    // 2. Fallback: Agar Backend o'chiq bo'lsa, frontend/.env.local dagi Telegram Bot orqali yuborish
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (botToken && chatId) {
      const text = [
        '📩 <b>Yangi xabar (Portfolio saytdan)</b>',
        '',
        `👤 <b>Ism:</b> ${escapeHtml(name)}`,
        `📞 <b>Telefon:</b> ${escapeHtml(phone)}`,
        `✈️ <b>Telegram / Email:</b> ${escapeHtml(contact)}`,
        '',
        `💬 <b>Xabar:</b>\n${escapeHtml(message)}`,
      ].join('\n');

      const tgRes = await fetch(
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

      if (tgRes.ok) {
        return NextResponse.json({
          ok: true,
          telegramSent: true,
          dbSaved,
          message: 'Xabaringiz muvaffaqiyatli yuborildi!',
        });
      }
    }

    return NextResponse.json(
      {
        message:
          "Backend server (4000-port) yoqilmagan yoki Telegram Bot sozlanmagan. Admin Panel (/admin/settings) da Bot Token va Chat ID kiriting.",
      },
      { status: 503 },
    );
  } catch {
    return NextResponse.json(
      { message: "Xabar yuborishda kutilmagan xatolik yuz berdi" },
      { status: 500 },
    );
  }
}

function escapeHtml(str: string) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
