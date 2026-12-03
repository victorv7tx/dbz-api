import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { TransformationsService } from './transformations.service';
import { CreateTransformationDto } from './dto/create-transformation.dto';

@ApiTags('Transformations')
@Controller('transformations')
export class TransformationsController {
  constructor(
    private readonly transformationsService: TransformationsService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Criar uma transformação para um personagem' })
  create(@Body() dto: CreateTransformationDto) {
    return this.transformationsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas as transformações' })
  findAll() {
    return this.transformationsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar uma transformação por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.transformationsService.findOne(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover uma transformação por ID' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.transformationsService.remove(id);
  }
}