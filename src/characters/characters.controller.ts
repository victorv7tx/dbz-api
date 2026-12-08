import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CharactersService } from './characters.service';
import { CreateCharacterDto } from './dto/create-character.dto';

@ApiBearerAuth()
// @UseGuards(AuthGuard('jwt'))
@ApiTags('Characters')
@Controller('characters')
export class CharactersController {
  constructor(private readonly charactersService: CharactersService) {}

  @Post()
  @ApiOperation({ summary: 'Criar um novo personagem de Dragon Ball Z' })
  create(@Body() dto: CreateCharacterDto) {
    return this.charactersService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar os personagens e respetivas transformações' })
  findAll() {
    return this.charactersService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar um personagem por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.charactersService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar parcialmente um personagem por ID' })
  updatePartial(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: Record<string, any>,
  ) {
    return this.charactersService.update(id, dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualizar um personagem por ID' })
  updateFull(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: Record<string, any>,
  ) {
    return this.charactersService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover um personagem por ID' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.charactersService.remove(id);
  }
}