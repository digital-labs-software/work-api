import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    OneToMany,
    CreateDateColumn,
  } from 'typeorm';
  
  import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { Mensaje } from 'src/mensajes/mensaje.entity';
import { ConversacionUsuario } from './conversacion-usuario.entity';

  @Entity('conversaciones')
  export class Conversacion {
    @PrimaryGeneratedColumn()
    id: number;
  
    @ManyToOne(
      () => Usuario,
      {
        nullable: true,
        eager: true,
      },
    )
    ultimo_usuario: Usuario;
  
    @Column({
      type: 'text',
      nullable: true,
    })
    ultimo_mensaje: string;
  
    @Column({
      type: 'timestamp',
      nullable: true,
    })
    ultimo_mensaje_en: Date;
  
    @CreateDateColumn()
    creado_en: Date;
  
    @OneToMany(
      () => Mensaje,
      (mensaje) => mensaje.conversacion,
    )
    mensajes: Mensaje[];
  
    @OneToMany(
      () => ConversacionUsuario,
      (cu) => cu.conversacion,
    )
    participantes: ConversacionUsuario[];
  }