import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Transformation } from '../../transformations/entities/transformation.entity';

@Entity('characters')
export class Character {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;

  @Column()
  ki: string;

  @Column()
  planet: string;

  @Column({ nullable: true })
  phases: string;

  @Column({ nullable: true })
  description?: string;

  @OneToMany(
    () => Transformation,
    (transformation) => transformation.character,
    { cascade: true },
  )
  transformations: Transformation[];
}