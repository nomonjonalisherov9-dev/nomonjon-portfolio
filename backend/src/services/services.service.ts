import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { ReorderDto } from '../common/dto/reorder.dto';
import { PrismaService } from '../prisma/prisma.service';
import { CreateServiceDto, UpdateServiceDto } from './dto/service.dto';

@Injectable()
export class ServicesService {
  constructor(private readonly prisma: PrismaService) {}

  findPublic() {
    return this.prisma.service.findMany({
      where: { isActive: true },
      orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
    });
  }

  findAllAdmin() {
    return this.prisma.service.findMany({
      orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
    });
  }

  async create(dto: CreateServiceDto) {
    const maxOrder = await this.prisma.service.aggregate({
      _max: { order: true },
    });

    return this.prisma.service.create({
      data: {
        title: dto.title as unknown as Prisma.InputJsonValue,
        description: dto.description as unknown as Prisma.InputJsonValue,
        iconName: dto.iconName ?? null,
        order: dto.order ?? (maxOrder._max.order ?? 0) + 1,
        isActive: dto.isActive ?? true,
      },
    });
  }

  async update(id: string, dto: UpdateServiceDto) {
    const item = await this.prisma.service.findUnique({ where: { id } });
    if (!item) {
      throw new NotFoundException('Xizmat topilmadi');
    }

    return this.prisma.service.update({
      where: { id },
      data: {
        ...(dto.title && { title: dto.title as unknown as Prisma.InputJsonValue }),
        ...(dto.description && {
          description: dto.description as unknown as Prisma.InputJsonValue,
        }),
        ...(dto.iconName !== undefined && { iconName: dto.iconName }),
        ...(dto.order !== undefined && { order: dto.order }),
        ...(dto.isActive !== undefined && { isActive: dto.isActive }),
      },
    });
  }

  async reorder(dto: ReorderDto) {
    await this.prisma.$transaction(
      dto.items.map((item) =>
        this.prisma.service.update({
          where: { id: item.id },
          data: { order: item.order },
        }),
      ),
    );
    return this.findAllAdmin();
  }

  async remove(id: string) {
    const item = await this.prisma.service.findUnique({ where: { id } });
    if (!item) {
      throw new NotFoundException('Xizmat topilmadi');
    }
    await this.prisma.service.delete({ where: { id } });
    return { message: "Xizmat o'chirildi" };
  }
}
