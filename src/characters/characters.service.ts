import {
  ConflictException,
  Injectable,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Character } from './entities/character.entity';
import { CreateCharacterDto } from './dto/create-character.dto';

@Injectable()
export class CharactersService implements OnModuleInit {
  constructor(
    @InjectRepository(Character)
    private readonly characterRepo: Repository<Character>,
  ) {}

  async onModuleInit() {
    const total = await this.characterRepo.count();
    if (total === 0) {
      const initialCharacters = [
        {
          name: 'Goku',
          ki: '150.000.000',
          planet: 'Planeta Vegeta',
          phases: 'Clássico, Saiyajin',
        },
        {
          name: 'Vegeta',
          ki: '120.000.000',
          planet: 'Planeta Vegeta',
          phases: 'Saiyajin',
        },
        {
          name: 'Piccolo',
          ki: '1.200.000',
          planet: 'Namekusei',
          phases: 'Clássico, Saiyajin, Fusão com Kami-Sama',
        },
        {
          name: 'Freeza',
          ki: '120.000.000',
          planet: 'Planeta Freeza 79',
          phases: '1.ª Forma, 2.ª Forma, 3.ª Forma, Forma Final, 100% Poder',
        },
        {
          name: 'Cell',
          ki: '900.000.000',
          planet: 'Terra',
          phases: 'Forma Imperfeita, Semi-Perfeita, Forma Perfeita, Super Perfeito',
        },
        {
          name: 'Majin Boo',
          ki: '1.000.000.000',
          planet: 'Desconhecido',
          phases: 'Boo Inocente, Super Boo, Boo Kid',
        },
      ];

      await this.characterRepo.save(initialCharacters);
      console.log('✅ 6 personagens de Dragon Ball Z inseridos no banco!');
    }
  }

  async create(dto: CreateCharacterDto) {
    const existing = await this.characterRepo.findOne({
      where: { name: dto.name },
    });
    if (existing) {
      throw new ConflictException(`O personagem "${dto.name}" já existe.`);
    }

    const character = this.characterRepo.create(dto);
    return this.characterRepo.save(character);
  }

  async findAll() {
    return this.characterRepo.find({
      relations: { transformations: true },
    });
  }

  async findOne(id: number) {
    const character = await this.characterRepo.findOne({
      where: { id },
      relations: { transformations: true },
    });
    if (!character) {
      throw new NotFoundException(`Personagem com ID ${id} não encontrado.`);
    }
    return character;
  }

  async update(id: number, dto: Record<string, any>) {
    const character = await this.findOne(id);

    if (dto.name && dto.name !== character.name) {
      const duplicate = await this.characterRepo.findOne({
        where: { name: dto.name },
      });
      if (duplicate) {
        throw new ConflictException(`O personagem "${dto.name}" já existe.`);
      }
    }

    const updated = this.characterRepo.merge(character, dto);
    return this.characterRepo.save(updated);
  }

  async remove(id: number) {
    const character = await this.findOne(id);
    return this.characterRepo.remove(character);
  }
}