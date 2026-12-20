import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  async onModuleInit() {
    // Lazy connect on first query (faster & resilient in serverless environments)
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
