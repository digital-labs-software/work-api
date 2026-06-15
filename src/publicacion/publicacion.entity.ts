import { OficioEntity } from 'src/oficios/oficio.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  ManyToOne,
  JoinColumn,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { PostulacionEntity } from 'src/postulaciones/postulacion.entity';
import { EmpleadorEntity } from 'src/empleadores/empleador.entity';
import { EstadoPublicacion } from './estado-publicacion.enum,';

@Entity('publicacion')
export class PublicacionEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  titulo: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  fecha: Date;

  @Column({ type: 'text' })
  descripcion: string;

  @ManyToOne(() => EmpleadorEntity, (empleador) => empleador.publicaciones, {
    nullable: false,
    onDelete: 'CASCADE',
    eager: true,
  })
  @JoinColumn({ name: 'empleadorId' })
  empleador: EmpleadorEntity;

  @OneToMany(() => PostulacionEntity, (p) => p.publicacion)
  postulaciones: PostulacionEntity[];

  @ManyToMany(() => OficioEntity, (oficio) => oficio.publicaciones, { eager: true })
  @JoinTable({
    name: 'publicacion_oficio',
    joinColumn: { name: 'publicacionId', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'oficioId', referencedColumnName: 'id' },
  })
  oficios: OficioEntity[];

  @Column({ nullable: true })
  duracionEstimada: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  pagoMin: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  pagoMax: number;

  @Column({ nullable: true })
  direccion: string;

  @Column({ type: 'float', nullable: true })
  lat: number;

  @Column({ type: 'float', nullable: true })
  lng: number;
  cantidadPostulantes?: number;
  distanciaKm?: number;
  @Column({
    type: 'enum',
    enum: EstadoPublicacion,
    default: EstadoPublicacion.PENDIENTE,
  })
  estado: EstadoPublicacion;
}