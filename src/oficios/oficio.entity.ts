import { CategoriaEntity } from 'src/categorias/categoria.entity';
import { PublicacionEntity } from 'src/publicacion/publicacion.entity';
import { TrabajadorOficioEntity } from 'src/trabajador-oficios/trabajador-oficio.entity';
import { TrabajadorEntity } from 'src/trabajadores/trabajador.entity';
import {
  Column,
  Entity,
  ManyToMany,
  ManyToOne,
  JoinColumn,
  PrimaryGeneratedColumn,
  OneToMany,
} from 'typeorm';

@Entity('oficios')
export class OficioEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  nombre: string;

  @Column({ nullable: true })
  descripcion: string;

  @Column({ nullable: true })
  categoriaId: number;

  @ManyToOne(() => CategoriaEntity, (categoria) => categoria.oficios, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'categoriaId' })
  categoria: CategoriaEntity;

  @OneToMany(
    () => TrabajadorOficioEntity,
    (trabajadorOficio) => trabajadorOficio.oficio,
  )
  trabajadorOficios: TrabajadorOficioEntity[];

  @ManyToMany(() => PublicacionEntity, (publicacion) => publicacion.oficios)
  publicaciones: PublicacionEntity[];
}