import {
  IsNumber,
  IsOptional,
  IsArray,
} from 'class-validator';

export class BuscarPublicacionesCercanasDto {
  @IsNumber()
  lat: number;

  @IsNumber()
  lng: number;

  @IsOptional()
  @IsNumber()
  radioKm?: number;

  @IsOptional()
  @IsArray()
  oficioIds?: number[];

  @IsOptional()
  @IsArray()
  categoriaIds?: number[];
}