import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { TrabajadorEntity } from 'src/trabajadores/trabajador.entity';
import { EmpleadorEntity } from 'src/empleadores/empleador.entity';
import { TipoResena } from './tipo-resena.enum';

@Entity('resenas')
export class ResenaEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Usuario, { nullable: false, onDelete: 'CASCADE' })
  autor_usuario: Usuario;

  @ManyToOne(() => TrabajadorEntity, { nullable: true, onDelete: 'CASCADE' })
  trabajador: TrabajadorEntity;

  @ManyToOne(() => EmpleadorEntity, { nullable: true, onDelete: 'CASCADE' })
  empleador: EmpleadorEntity;

  @Column({
    type: 'enum',
    enum: TipoResena,
  })
  tipo_resena: TipoResena;

  @Column({ type: 'int' })
  calificacion: number;

  @Column({ type: 'text', nullable: true })
  comentario: string;

  @CreateDateColumn()
  fecha: Date;
}