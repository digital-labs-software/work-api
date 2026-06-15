import {
    Entity,
    PrimaryGeneratedColumn,
    ManyToOne,
    Column,
    CreateDateColumn,
  } from 'typeorm';
  
  import { Usuario } from 'src/usuarios/entities/usuario.entity';
  import { Conversacion } from './conversacion.entity';
  
  @Entity('conversaciones_usuarios')
  export class ConversacionUsuario {
    @PrimaryGeneratedColumn()
    id: number;
  
    @ManyToOne(
      () => Usuario,
      (usuario) => usuario.conversaciones,
      {
        eager: true,
        onDelete: 'CASCADE',
      },
    )
    usuario: Usuario;
  
    @ManyToOne(
      () => Conversacion,
      (conversacion) => conversacion.participantes,
      {
        onDelete: 'CASCADE',
      },
    )
    conversacion: Conversacion;
  
    @Column({
      default: 0,
    })
    no_leidos: number;
  
    @CreateDateColumn()
    creado_en: Date;
  }