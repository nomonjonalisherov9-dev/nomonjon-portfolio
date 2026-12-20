import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { Roles } from '../common/decorators/roles.decorator';
import { ReorderDto } from '../common/dto/reorder.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { CreateProjectDto, UpdateProjectDto } from './dto/project.dto';
import { ProjectsService } from './projects.service';

@ApiTags('Projects')
@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  @ApiOperation({ summary: 'Ommaviy chop etilgan loyihalar' })
  findPublic() {
    return this.projectsService.findPublic();
  }

  @Get('slug/:slug')
  @ApiOperation({ summary: 'Loyiha batafsil sahifasi (/projects/[slug])' })
  findBySlug(@Param('slug') slug: string) {
    return this.projectsService.findBySlug(slug);
  }

  @Get('admin')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Barcha loyihalar (Admin)' })
  findAllAdmin() {
    return this.projectsService.findAllAdmin();
  }

  @Get('admin/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Bitta loyiha (Admin tahrirlash uchun)' })
  findOneAdmin(@Param('id') id: string) {
    return this.projectsService.findOneAdmin(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: "Yangi loyiha qo'shish" })
  create(@Body() dto: CreateProjectDto) {
    return this.projectsService.create(dto);
  }

  @Patch('reorder')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Drag & Drop tartibni saqlash' })
  reorder(@Body() dto: ReorderDto) {
    return this.projectsService.reorder(dto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Loyihani tahrirlash' })
  update(@Param('id') id: string, @Body() dto: UpdateProjectDto) {
    return this.projectsService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: "Loyihani o'chirish" })
  remove(@Param('id') id: string) {
    return this.projectsService.remove(id);
  }
}
