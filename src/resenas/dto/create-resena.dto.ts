import { IsEnum, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';
import { TipoResena } from '../tipo-resena.enum';

export class CreateResenaDto {
  @IsInt()
  autorUsuarioId: number;

  @IsOptional()
  @IsInt()
  trabajadorId?: number;

  @IsOptional()
  @IsInt()
  empleadorId?: number;

  @IsEnum(TipoResena)
  tipo_resena: TipoResena;

  @IsInt()
  @Min(1)
  @Max(5)
  calificacion: number;

  @IsOptional()
  @IsString()
  comentario?: string;
}