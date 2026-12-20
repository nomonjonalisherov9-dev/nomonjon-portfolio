import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { ReorderDto } from '../common/dto/reorder.dto';
import { PrismaService } from '../prisma/prisma.service';
import { CreateExperienceDto, UpdateExperienceDto } from './dto/experience.dto';

@Injectable()
export class ExperiencesService {
  constructor(private readonly prisma: PrismaService) {}

  findPublic() {
    return this.prisma.experience.findMany({
      where: { isActive: true },
      orderBy: [{ order: 'asc' }, { startDate: 'desc' }],
    });
  }

  findAllAdmin() {
    return this.prisma.experience.findMany({
      orderBy: [{ order: 'asc' }, { startDate: 'desc' }],
    });
  }

  async create(dto: CreateExperienceDto) {
    const maxOrder = await this.prisma.experience.aggregate({
      _max: { order: true },
    });

    return this.prisma.experience.create({
      data: {
        company: dto.company.trim(),
        companyLogoUrl: dto.companyLogoUrl ?? null,
        role: dto.role as unknown as Prisma.InputJsonValue,
        description: dto.description as unknown as Prisma.InputJsonValue,
        startDate: new Date(dto.startDate),
        endDate: dto.isCurrent ? null : dto.endDate ? new Date(dto.endDate) : null,
        isCurrent: dto.isCurrent ?? false,
        techStack: dto.techStack ?? [],
        order: dto.order ?? (maxOrder._max.order ?? 0) + 1,
        isActive: dto.isActive ?? true,
      },
    });
  }

  async update(id: string, dto: UpdateExperienceDto) {
    const item = await this.prisma.experience.findUnique({ where: { id } });
    if (!item) {
      throw new NotFoundException('Ish joyi topilmadi');
    }

    return this.prisma.experience.update({
      where: { id },
      data: {
        ...(dto.company !== undefined && { company: dto.company.trim() }),
        ...(dto.companyLogoUrl !== undefined && { companyLogoUrl: dto.companyLogoUrl }),
        ...(dto.role && { role: dto.role as unknown as Prisma.InputJsonValue }),
        ...(dto.description && {
          description: dto.description as unknown as Prisma.InputJsonValue,
        }),
        ...(dto.startDate !== undefined && { startDate: new Date(dto.startDate) }),
        ...(dto.isCurrent !== undefined && {
          isCurrent: dto.isCurrent,
          ...(dto.isCurrent ? { endDate: null } : {}),
        }),
        ...(dto.endDate !== undefined && !dto.isCurrent && {
          endDate: dto.endDate ? new Date(dto.endDate) : null,
        }),
        ...(dto.techStack !== undefined && { techStack: dto.techStack }),
        ...(dto.order !== undefined && { order: dto.order }),
        ...(dto.isActive !== undefined && { isActive: dto.isActive }),
      },
    });
  }

  async reorder(dto: ReorderDto) {
    await this.prisma.$transaction(
      dto.items.map((item) =>
        this.prisma.experience.update({
          where: { id: item.id },
          data: { order: item.order },
        }),
      ),
    );
    return this.findAllAdmin();
  }

  async remove(id: string) {
    const item = await this.prisma.experience.findUnique({ where: { id } });
    if (!item) {
      throw new NotFoundException('Ish joyi topilmadi');
    }
    await this.prisma.experience.delete({ where: { id } });
    return { message: "Ish joyi o'chirildi" };
  }
}
