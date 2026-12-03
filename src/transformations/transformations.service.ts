import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transformation } from './entities/transformation.entity';
import { Character } from '../characters/entities/character.entity';
import { CreateTransformationDto } from './dto/create-transformation.dto';

@Injectable()
export class TransformationsService {
  constructor(
    @InjectRepository(Transformation)
    private readonly transformationRepo: Repository<Transformation>,
    @InjectRepository(Character)
    private readonly characterRepo: Repository<Character>,
  ) {}

  async create(dto: CreateTransformationDto) {
    const character = await this.characterRepo.findOne({
      where: { id: dto.characterId },
    });

    if (!character) {
      throw new NotFoundException(
        `Personagem com ID ${dto.characterId} não encontrado.`,
      );
    }

    const transformation = this.transformationRepo.create({
      name: dto.name,
      description: dto.description,
      character,
    });

    return this.transformationRepo.save(transformation);
  }

  async findAll() {
    return this.transformationRepo.find({
      relations: { character: true },
    });
  }

  async findOne(id: number) {
    const transformation = await this.transformationRepo.findOne({
      where: { id },
      relations: { character: true },
    });

    if (!transformation) {
      throw new NotFoundException(`Transformação com ID ${id} não encontrada.`);
    }

    return transformation;
  }

  async remove(id: number) {
    const transformation = await this.findOne(id);
    return this.transformationRepo.remove(transformation);
  }
}