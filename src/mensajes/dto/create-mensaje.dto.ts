import {
    IsNumber,
    IsString,
  } from 'class-validator';
  
  export class CreateMensajeDto {
  
    @IsNumber()
    usuarioId: number;
  
    @IsNumber()
    conversacionId: number;
  
    @IsString()
    mensaje: string;
  
    @IsString()
    tipoMensaje: string;
  }