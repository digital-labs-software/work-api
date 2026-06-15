import { OficioEntity } from 'src/oficios/oficio.entity';
import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('categorias')
export class CategoriaEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  nombre: string;

  @OneToMany(() => OficioEntity, (oficio) => oficio.categoria)
  oficios: OficioEntity[];
}