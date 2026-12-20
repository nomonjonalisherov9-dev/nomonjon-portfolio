import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { randomUUID } from 'crypto';
import { extname } from 'path';

const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/svg+xml',
];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

@Injectable()
export class UploadService {
  private supabase: SupabaseClient | null = null;
  private readonly bucket: string;

  constructor(private readonly configService: ConfigService) {
    const url = this.configService.get<string>('SUPABASE_URL');
    const key = this.configService.get<string>('SUPABASE_SERVICE_ROLE_KEY');
    this.bucket = this.configService.get<string>(
      'SUPABASE_STORAGE_BUCKET',
      'portfolio-media',
    );

    if (url && key) {
      this.supabase = createClient(url, key, {
        auth: { persistSession: false },
      });
    }
  }

  private ensureClient(): SupabaseClient {
    if (!this.supabase) {
      throw new InternalServerErrorException(
        'Supabase Storage sozlanmagan. SUPABASE_URL va SUPABASE_SERVICE_ROLE_KEY ni .env ga kiriting.',
      );
    }
    return this.supabase;
  }

  async uploadImage(file: Express.Multer.File, folder = 'general') {
    if (!file) {
      throw new BadRequestException('Fayl yuklanmadi');
    }
    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      throw new BadRequestException(
        'Faqat JPEG, PNG, WEBP, GIF yoki SVG rasmlarga ruxsat beriladi',
      );
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      throw new BadRequestException('Rasm hajmi 5 MB dan oshmasligi kerak');
    }

    const client = this.ensureClient();
    const safeFolder = folder.replace(/[^a-zA-Z0-9_-]/g, '') || 'general';
    const ext = extname(file.originalname) || '.png';
    const path = `${safeFolder}/${randomUUID()}${ext}`;

    const { error } = await client.storage
      .from(this.bucket)
      .upload(path, file.buffer, {
        contentType: file.mimetype,
        upsert: false,
      });

    if (error) {
      throw new InternalServerErrorException(
        `Rasmni yuklashda xatolik: ${error.message}`,
      );
    }

    const { data } = client.storage.from(this.bucket).getPublicUrl(path);

    return {
      url: data.publicUrl,
      path,
      size: file.size,
      mimetype: file.mimetype,
    };
  }

  async deleteImage(path: string) {
    if (!path) {
      throw new BadRequestException('Fayl yo\'li (path) ko\'rsatilmagan');
    }
    const client = this.ensureClient();
    const { error } = await client.storage.from(this.bucket).remove([path]);
    if (error) {
      throw new InternalServerErrorException(
        `Rasmni o'chirishda xatolik: ${error.message}`,
      );
    }
    return { message: "Rasm o'chirildi" };
  }
}
