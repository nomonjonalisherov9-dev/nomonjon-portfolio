import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { ReorderDto } from '../common/dto/reorder.dto';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProjectDto, UpdateProjectDto } from './dto/project.dto';

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  findPublic() {
    return this.prisma.project.findMany({
      where: { isPublished: true },
      orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
    });
  }

  async findBySlug(slug: string) {
    const project = await this.prisma.project.findFirst({
      where: { slug, isPublished: true },
    });
    if (!project) {
      throw new NotFoundException('Loyiha topilmadi');
    }

    const allPublished = await this.prisma.project.findMany({
      where: { isPublished: true },
      select: { slug: true, title: true },
      orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
    });

    const idx = allPublished.findIndex((p) => p.slug === slug);
    const prevProject = idx > 0 ? allPublished[idx - 1] : null;
    const nextProject =
      idx >= 0 && idx < allPublished.length - 1 ? allPublished[idx + 1] : null;

    return {
      ...project,
      prevProject,
      nextProject,
    };
  }

  findAllAdmin() {
    return this.prisma.project.findMany({
      orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
    });
  }

  async findOneAdmin(id: string) {
    const project = await this.prisma.project.findUnique({ where: { id } });
    if (!project) {
      throw new NotFoundException('Loyiha topilmadi');
    }
    return project;
  }

  async create(dto: CreateProjectDto) {
    const rawSlug = dto.slug || dto.title.en || dto.title.uz || `project-${Date.now()}`;
    const slug = slugify(rawSlug) || `project-${Date.now()}`;

    const existing = await this.prisma.project.findUnique({ where: { slug } });
    if (existing) {
      throw new ConflictException(`"${slug}" slug bilan loyiha allaqachon mavjud`);
    }

    const maxOrder = await this.prisma.project.aggregate({
      _max: { order: true },
    });

    return this.prisma.project.create({
      data: {
        slug,
        title: dto.title as unknown as Prisma.InputJsonValue,
        shortDescription: dto.shortDescription as unknown as Prisma.InputJsonValue,
        fullDescription: dto.fullDescription as unknown as Prisma.InputJsonValue,
        coverImageUrl: dto.coverImageUrl ?? null,
        galleryUrls: dto.galleryUrls ?? [],
        liveUrl: dto.liveUrl ?? null,
        githubUrl: dto.githubUrl ?? null,
        techStack: dto.techStack ?? [],
        order: dto.order ?? (maxOrder._max.order ?? 0) + 1,
        isFeatured: dto.isFeatured ?? false,
        isPublished: dto.isPublished ?? true,
      },
    });
  }

  async update(id: string, dto: UpdateProjectDto) {
    const item = await this.prisma.project.findUnique({ where: { id } });
    if (!item) {
      throw new NotFoundException('Loyiha topilmadi');
    }

    let nextSlug: string | undefined;
    if (dto.slug !== undefined) {
      nextSlug = slugify(dto.slug);
      if (nextSlug && nextSlug !== item.slug) {
        const duplicate = await this.prisma.project.findUnique({
          where: { slug: nextSlug },
        });
        if (duplicate) {
          throw new ConflictException(`"${nextSlug}" slug allaqachon band`);
        }
      }
    }

    return this.prisma.project.update({
      where: { id },
      data: {
        ...(nextSlug && { slug: nextSlug }),
        ...(dto.title && { title: dto.title as unknown as Prisma.InputJsonValue }),
        ...(dto.shortDescription && {
          shortDescription: dto.shortDescription as unknown as Prisma.InputJsonValue,
        }),
        ...(dto.fullDescription && {
          fullDescription: dto.fullDescription as unknown as Prisma.InputJsonValue,
        }),
        ...(dto.coverImageUrl !== undefined && { coverImageUrl: dto.coverImageUrl }),
        ...(dto.galleryUrls !== undefined && { galleryUrls: dto.galleryUrls }),
        ...(dto.liveUrl !== undefined && { liveUrl: dto.liveUrl }),
        ...(dto.githubUrl !== undefined && { githubUrl: dto.githubUrl }),
        ...(dto.techStack !== undefined && { techStack: dto.techStack }),
        ...(dto.order !== undefined && { order: dto.order }),
        ...(dto.isFeatured !== undefined && { isFeatured: dto.isFeatured }),
        ...(dto.isPublished !== undefined && { isPublished: dto.isPublished }),
      },
    });
  }

  async reorder(dto: ReorderDto) {
    await this.prisma.$transaction(
      dto.items.map((item) =>
        this.prisma.project.update({
          where: { id: item.id },
          data: { order: item.order },
        }),
      ),
    );
    return this.findAllAdmin();
  }

  async remove(id: string) {
    const item = await this.prisma.project.findUnique({ where: { id } });
    if (!item) {
      throw new NotFoundException('Loyiha topilmadi');
    }
    await this.prisma.project.delete({ where: { id } });
    return { message: "Loyiha o'chirildi" };
  }
}
