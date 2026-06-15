import { Type } from 'class-transformer';
import {
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

class TrabajadorOficioDto {
  @IsInt()
  oficioId: number;

  @IsOptional()
  @IsInt()
  experiencia_anios?: number;

  @IsOptional()
  @IsString()
  descripcion?: string;
}

export class CreateTrabajadorDto {
  @IsInt()
  usuarioId: number;

  @IsString()
  dni: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsOptional()
  @IsArray()
  oficioIds?: number[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TrabajadorOficioDto)
  oficios?: TrabajadorOficioDto[];
}