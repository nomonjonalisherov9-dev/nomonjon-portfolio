import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class LocalizedTextDto {
  @ApiProperty({ example: "O'zbekcha matn" })
  @IsString()
  uz: string;

  @ApiProperty({ example: 'Текст на русском' })
  @IsString()
  ru: string;

  @ApiProperty({ example: 'English text' })
  @IsString()
  en: string;
}
