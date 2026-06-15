import { IsEnum } from 'class-validator';
import { EstadoPublicacion } from '../estado-publicacion.enum,';


export class UpdateEstadoPublicacionDto {

  @IsEnum(EstadoPublicacion)
  estado: EstadoPublicacion;
}