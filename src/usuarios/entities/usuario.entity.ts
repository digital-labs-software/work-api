import { PerfilProfesional } from 'src/perfil-profesional/entities/perfil-profesional.entity';
import { Rol } from 'src/Rol/rol';
import { TrabajadorEntity } from 'src/trabajadores/trabajador.entity';
import { ConversacionUsuario } from 'src/conversaciones/conversacion-usuario.entity';
import { EmpleadorEntity } from 'src/empleadores/empleador.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  JoinTable,
  OneToOne,
  OneToMany,
} from 'typeorm';
import { Mensaje } from 'src/mensajes/mensaje.entity';

@Entity()
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column({ nullable: true, default: null })
  apellido?: string;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  descripcion: string;

  @Column({ nullable: true })
  foto_url: string;

  @Column({ unique: true, nullable: true })
  dni?: string;

  @Column({ nullable: true, select: false })
  password?: string;

  @Column({ default: false })
  googleAuth: boolean;

  @Column({ nullable: true })
  telefono: string;

  @Column({ nullable: true, unique: true })
  ruc?: string;

  @Column({ default: false })
  rucVerificado: boolean;

  @ManyToMany(() => Rol)
  @JoinTable({
    name: 'usuario_roles',
    joinColumn: { name: 'usuario_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'rol_id', referencedColumnName: 'id' },
  })
  roles: Rol[];

  @OneToOne(() => TrabajadorEntity, (trabajador) => trabajador.usuario)
  trabajador: TrabajadorEntity;

  @OneToOne(() => EmpleadorEntity, (empleador) => empleador.usuario)
  empleador: EmpleadorEntity;
  
  @OneToMany(
    () => Mensaje,
    (mensaje) => mensaje.usuario,
  )
  mensajes: Mensaje[];

  @OneToMany(
    () => ConversacionUsuario,
    (cu) => cu.usuario,
  )
  conversaciones: ConversacionUsuario[];

}

