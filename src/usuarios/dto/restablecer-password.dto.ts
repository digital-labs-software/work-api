import {
    IsEmail,
    IsString,
    MinLength,
  } from 'class-validator';
  
  export class RestablecerPasswordDto {
    @IsEmail()
    email: string;
  
    @IsString()
    codigo: string;
  
    @IsString()
    @MinLength(6)
    password: string;
  }