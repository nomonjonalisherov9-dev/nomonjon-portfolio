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
import { CreateTechnologyDto, UpdateTechnologyDto } from './dto/technology.dto';
import { TechnologiesService } from './technologies.service';

@ApiTags('Technologies')
@Controller('technologies')
export class TechnologiesController {
  constructor(private readonly technologiesService: TechnologiesService) {}

  @Get()
  @ApiOperation({ summary: 'Ommaviy faol texnologiyalar (slider uchun)' })
  findPublic() {
    return this.technologiesService.findPublic();
  }

  @Get('admin')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Barcha texnologiyalar (Admin)' })
  findAllAdmin() {
    return this.technologiesService.findAllAdmin();
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: "Yangi texnologiya qo'shish" })
  create(@Body() dto: CreateTechnologyDto) {
    return this.technologiesService.create(dto);
  }

  @Patch('reorder')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Drag & Drop tartibni saqlash' })
  reorder(@Body() dto: ReorderDto) {
    return this.technologiesService.reorder(dto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Texnologiyani tahrirlash' })
  update(@Param('id') id: string, @Body() dto: UpdateTechnologyDto) {
    return this.technologiesService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: "Texnologiyani o'chirish" })
  remove(@Param('id') id: string) {
    return this.technologiesService.remove(id);
  }
}
