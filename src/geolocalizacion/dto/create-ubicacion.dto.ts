import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateUbicacionDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  last_name: string;

  @IsString()
  description: string;

  @IsString()
  photo_url: string;

  @IsNumber()
  rating: number;

  @IsNumber()
  longitude: number;

  @IsNumber()
  latitude: number;
}
