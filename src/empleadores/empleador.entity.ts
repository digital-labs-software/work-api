import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { PublicacionEntity } from 'src/publicacion/publicacion.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';

@Entity('empleadores')
export class EmpleadorEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => Usuario, (usuario) => usuario.empleador, {
    eager: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'usuarioId' })
  usuario: Usuario;

  @Column({ unique: true })
  usuarioId: number;

  @Column({ unique: true, nullable: true })
  ruc: string;

  @Column({ nullable: true })
  tipo: string;

  @Column({ nullable: true })
  razon_social: string;

  @Column({ nullable: true, type: 'text' })
  descripcion: string;

  @Column({ default: 0 })
  total_publicaciones: number;

  @Column({ default: false })
  rucVerificado: boolean;

  @OneToMany(() => PublicacionEntity, (publicacion) => publicacion.empleador)
  publicaciones: PublicacionEntity[];
}