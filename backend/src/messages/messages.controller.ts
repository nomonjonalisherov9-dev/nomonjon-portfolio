import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { MessageStatus, Role } from '@prisma/client';
import { Request } from 'express';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { CreateMessageDto, UpdateMessageStatusDto } from './dto/message.dto';
import { MessagesService } from './messages.service';

@ApiTags('Messages (Contact Form)')
@Controller('messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post()
  @Throttle({ default: { limit: 3, ttl: 60000 } })
  @ApiOperation({ summary: 'Bog\'lanish formasidan xabar yuborish (Public)' })
  create(@Body() dto: CreateMessageDto, @Req() req: Request) {
    const ip =
      (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() ||
      req.ip;
    return this.messagesService.create(dto, ip);
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiCookieAuth('access_token')
  @ApiQuery({ name: 'status', enum: MessageStatus, required: false })
  @ApiOperation({ summary: 'Kelgan xabarlar ro\'yxati (Admin / Editor)' })
  findAll(@Query('status') status?: MessageStatus) {
    return this.messagesService.findAll(status);
  }

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR)
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Xabar holatini yangilash (NEW / READ / ARCHIVED)' })
  updateStatus(@Param('id') id: string, @Body() dto: UpdateMessageStatusDto) {
    return this.messagesService.updateStatus(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: "Xabarni o'chirish (Faqat ADMIN)" })
  remove(@Param('id') id: string) {
    return this.messagesService.remove(id);
  }
}
