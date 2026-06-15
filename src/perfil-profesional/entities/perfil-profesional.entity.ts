import { TrabajadorEntity } from 'src/trabajadores/trabajador.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
} from 'typeorm';

@Entity('perfil_profesional')
export class PerfilProfesional {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  tituloProfesional: string;

  @Column()
  descripcionProfesional: string;

  @OneToOne(() => TrabajadorEntity, (trabajador) => trabajador.perfilProfesional, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'trabajadorId' })
  trabajador: TrabajadorEntity;
}