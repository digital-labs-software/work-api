import { IsEnum } from 'class-validator';
import { EstadoPostulacion } from '../estado-postulacion.enum';

export class UpdatePostulacionDto {
  @IsEnum(EstadoPostulacion)
  estado: EstadoPostulacion;
}