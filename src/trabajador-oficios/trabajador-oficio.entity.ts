import { OficioEntity } from 'src/oficios/oficio.entity';
import { TrabajadorEntity } from 'src/trabajadores/trabajador.entity';

import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
} from 'typeorm';

@Entity('trabajador_oficio')
export class TrabajadorOficioEntity {
  @PrimaryColumn()
  trabajadorId: number;

  @PrimaryColumn()
  oficioId: number;

  @Column({ nullable: true })
  experiencia_anios: number;

  @Column({ nullable: true, type: 'text' })
  descripcion: string;

  @ManyToOne(() => TrabajadorEntity, (trabajador) => trabajador.trabajadorOficios, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'trabajadorId' })
  trabajador: TrabajadorEntity;

  @ManyToOne(() => OficioEntity, (oficio) => oficio.trabajadorOficios, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'oficioId' })
  oficio: OficioEntity;
}