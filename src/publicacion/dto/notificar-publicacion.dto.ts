import { IsInt, IsNumber } from 'class-validator';

export class NotificarPublicacionDto {
  @IsInt()
  empresaId: number;

  @IsInt()
  publicacionId: number;

  @IsNumber()
  lat: number;

  @IsNumber()
  lng: number;

  @IsNumber()
  radio: number;
}
