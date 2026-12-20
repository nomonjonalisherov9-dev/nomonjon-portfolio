import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { ReorderDto } from '../common/dto/reorder.dto';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTechnologyDto, UpdateTechnologyDto } from './dto/technology.dto';

@Injectable()
export class TechnologiesService {
  constructor(private readonly prisma: PrismaService) {}

  findPublic() {
    return this.prisma.technology.findMany({
      where: { isActive: true },
      orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
    });
  }

  findAllAdmin() {
    return this.prisma.technology.findMany({
      orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
    });
  }

  async create(dto: CreateTechnologyDto) {
    const existing = await this.prisma.technology.findUnique({
      where: { name: dto.name.trim() },
    });
    if (existing) {
      throw new ConflictException('Bu nomdagi texnologiya allaqachon mavjud');
    }

    const maxOrder = await this.prisma.technology.aggregate({
      _max: { order: true },
    });

    return this.prisma.technology.create({
      data: {
        name: dto.name.trim(),
        iconUrl: dto.iconUrl ?? null,
        category: dto.category ?? null,
        order: dto.order ?? (maxOrder._max.order ?? 0) + 1,
        isActive: dto.isActive ?? true,
      },
    });
  }

  async update(id: string, dto: UpdateTechnologyDto) {
    const item = await this.prisma.technology.findUnique({ where: { id } });
    if (!item) {
      throw new NotFoundException('Texnologiya topilmadi');
    }

    if (dto.name && dto.name.trim() !== item.name) {
      const duplicate = await this.prisma.technology.findUnique({
        where: { name: dto.name.trim() },
      });
      if (duplicate) {
        throw new ConflictException('Bu nomdagi texnologiya allaqachon mavjud');
      }
    }

    return this.prisma.technology.update({
      where: { id },
      data: {
        ...(dto.name !== undefined && { name: dto.name.trim() }),
        ...(dto.iconUrl !== undefined && { iconUrl: dto.iconUrl }),
        ...(dto.category !== undefined && { category: dto.category }),
        ...(dto.order !== undefined && { order: dto.order }),
        ...(dto.isActive !== undefined && { isActive: dto.isActive }),
      },
    });
  }

  async reorder(dto: ReorderDto) {
    await this.prisma.$transaction(
      dto.items.map((item) =>
        this.prisma.technology.update({
          where: { id: item.id },
          data: { order: item.order },
        }),
      ),
    );
    return this.findAllAdmin();
  }

  async remove(id: string) {
    const item = await this.prisma.technology.findUnique({ where: { id } });
    if (!item) {
      throw new NotFoundException('Texnologiya topilmadi');
    }
    await this.prisma.technology.delete({ where: { id } });
    return { message: "Texnologiya o'chirildi" };
  }
}
