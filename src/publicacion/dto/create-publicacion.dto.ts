import { IsNotEmpty, IsString, IsInt, IsOptional, IsArray, IsNumber } from 'class-validator';

export class CreatePublicacionDto {
  @IsNotEmpty()
  @IsString()
  titulo: string;

  @IsOptional()
  fecha?: Date;

  @IsNotEmpty()
  @IsString()
  descripcion: string;

  @IsNotEmpty()
  @IsInt()
  usuarioId: number;
  @IsArray()
  oficioIds: number[];

  @IsOptional()
  @IsString()
  duracionEstimada?: string;

  @IsOptional()
  @IsNumber()
  pagoMin?: number;

  @IsOptional()
  @IsNumber()
  pagoMax?: number;

  @IsOptional()
  @IsString()
  direccion?: string;

  @IsOptional()
  @IsNumber()
  lat?: number;

  @IsOptional()
  @IsNumber()
  lng?: number;
}