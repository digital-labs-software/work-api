import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  Column,
  CreateDateColumn,
  Unique,
  JoinColumn,
} from 'typeorm';
import { PublicacionEntity } from 'src/publicacion/publicacion.entity';
import { EstadoPostulacion } from './estado-postulacion.enum';
import { TrabajadorEntity } from 'src/trabajadores/trabajador.entity';

@Entity('postulaciones')
@Unique(['trabajador', 'publicacion'])
export class PostulacionEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => TrabajadorEntity, (trabajador) => trabajador.postulaciones, {
    eager: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'trabajadorId' })
  trabajador: TrabajadorEntity;

  @ManyToOne(() => PublicacionEntity, (pub) => pub.postulaciones, {
    onDelete: 'CASCADE',
    eager: true,
  })
  @JoinColumn({ name: 'publicacionId' })
  publicacion: PublicacionEntity;

  @Column({
    type: 'enum',
    enum: EstadoPostulacion,
    default: EstadoPostulacion.PENDIENTE,
  })
  estado: EstadoPostulacion;

  @CreateDateColumn()
  fechaPostulacion: Date;
}