import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { MessageStatus } from '@prisma/client';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateMessageDto {
  @ApiProperty({ example: 'Ali Valiyev' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  name: string;

  @ApiProperty({ example: '@username yoki ali@example.com' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(160)
  email: string;

  @ApiPropertyOptional({ example: '+998 90 123 45 67' })
  @IsOptional()
  @IsString()
  @MaxLength(40)
  phone?: string;

  @ApiProperty({ example: "Assalomu alaykum, menga biznes sayt kerak edi." })
  @IsString()
  @IsNotEmpty()
  @MaxLength(3000)
  message: string;

  @ApiPropertyOptional({ description: 'Spam botlarni tutish uchun yashirin maydon (bo\'sh bo\'lishi kerak)' })
  @IsOptional()
  @IsString()
  website?: string;
}

export class UpdateMessageStatusDto {
  @ApiProperty({ enum: MessageStatus })
  @IsEnum(MessageStatus)
  status: MessageStatus;
}
