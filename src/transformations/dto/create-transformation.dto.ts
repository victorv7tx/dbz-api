import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateTransformationDto {
  @ApiProperty({ example: 'Super Saiyajin' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({
    example: 'Transformação icónica ativada após a fúria contra o Freeza.',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 1, description: 'ID do personagem (Character)' })
  @IsInt()
  @Min(1)
  characterId: number;
}