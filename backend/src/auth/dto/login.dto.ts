import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'n1monjon_alisherov', description: 'Admin paroli' })
  @IsString()
  @IsNotEmpty({ message: 'Parolni kiriting' })
  @MaxLength(128)
  password: string;
}
