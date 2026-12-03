import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCharacterDto {
  @ApiProperty({ example: 'Goku' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: '150.000.000' })
  @IsString()
  @IsNotEmpty()
  ki: string;

  @ApiProperty({ example: 'Planeta Vegeta' })
  @IsString()
  @IsNotEmpty()
  planet: string;

  @ApiPropertyOptional({ example: 'Infância, Saga Saiyajin, Saga Freeza, Saga Cell, Saga Majin Boo' })
  @IsOptional()
  @IsString()
  phases?: string;
}