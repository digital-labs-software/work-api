import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';

import { TrabajadorEntity } from 'src/trabajadores/trabajador.entity';
import { EmpleadorEntity } from 'src/empleadores/empleador.entity';
import { PublicacionEntity } from 'src/publicacion/publicacion.entity';
import { TipoCalificacion } from './complementario/tipo-calificacion.enum';

@Entity('calificaciones')
export class CalificacionEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => TrabajadorEntity, { nullable: false, onDelete: 'CASCADE' })
  trabajador: TrabajadorEntity;

  @ManyToOne(() => EmpleadorEntity, { nullable: false, onDelete: 'CASCADE' })
  empleador: EmpleadorEntity;

  @ManyToOne(() => PublicacionEntity, { nullable: false, onDelete: 'CASCADE' })
  publicacion: PublicacionEntity;

  @Column({
    type: 'enum',
    enum: TipoCalificacion,
  })
  tipo: TipoCalificacion;

  @Column({ type: 'int' })
  puntaje: number;

  @Column({ type: 'text', nullable: true })
  comentario?: string;

  @CreateDateColumn()
  fecha: Date;
}