import { PerfilProfesional } from 'src/perfil-profesional/entities/perfil-profesional.entity';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { PostulacionEntity } from 'src/postulaciones/postulacion.entity';
import { OficioEntity } from 'src/oficios/oficio.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  OneToMany,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { TrabajadorOficioEntity } from 'src/trabajador-oficios/trabajador-oficio.entity';


@Entity('trabajadores')
export class TrabajadorEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => Usuario, (usuario) => usuario.trabajador, {
    eager: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'usuarioId' })
  usuario: Usuario;

  @Column({ unique: true })
  usuarioId: number;

  @Column({ unique: true })
  dni: string;
  @Column({ nullable: true, type: 'text' })
  descripcion: string;

  @Column({ default: true })
  disponible: boolean;

  @Column({ default: 0 })
  total_trabajos: number;

  @OneToMany(() => PostulacionEntity, (postulacion) => postulacion.trabajador)
  postulaciones: PostulacionEntity[];

  @OneToMany(
    () => TrabajadorOficioEntity,
    (trabajadorOficio) => trabajadorOficio.trabajador,
    {
      cascade: true,
      eager: true,
    },
  )
  trabajadorOficios: TrabajadorOficioEntity[];

  @OneToOne(() => PerfilProfesional, (perfil) => perfil.trabajador)
  perfilProfesional: PerfilProfesional;

}