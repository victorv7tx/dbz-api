import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TransformationsService } from './transformations.service';
import { TransformationsController } from './transformations.controller';
import { Transformation } from './entities/transformation.entity';
import { Character } from '../characters/entities/character.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Transformation, Character])],
  controllers: [TransformationsController],
  providers: [TransformationsService],
})
export class TransformationsModule {}