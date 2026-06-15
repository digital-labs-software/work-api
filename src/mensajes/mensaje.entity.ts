import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    CreateDateColumn,
} from 'typeorm';

import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { Conversacion } from 'src/conversaciones/conversacion.entity';

@Entity('mensajes')
export class Mensaje {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(
        () => Usuario,
        (usuario) => usuario.mensajes,
        {
            eager: true,
        },
    )
    usuario: Usuario;

    @ManyToOne(
        () => Conversacion,
        (conversacion) => conversacion.mensajes,
        {
            onDelete: 'CASCADE',
        },
    )
    conversacion: Conversacion;

    @Column({
        type: 'text',
    })
    mensaje: string;
    @Column({
        type: 'varchar',
        default: 'texto',
    })
    tipo_mensaje: string;

    @Column({
        default: false,
    })
    leido: boolean;

    @CreateDateColumn()
    creado_en: Date;


}