import { Injectable, BadRequestException } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class DocumentoService {

  private API_TOKEN = 'f0683154187582ff444747fa72abe7e8c3f9e8b1220b08567fe58513645fabeb';

  async verificar(numero: string) {

    if (/^\d{8}$/.test(numero)) {
      return this.consultarDni(numero);
    }

    if (/^\d{11}$/.test(numero)) {
      return this.consultarRuc(numero);
    }

    throw new BadRequestException('Documento inválido');
  }

  private async consultarDni(dni: string) {
    const url = `https://my.apidev.pro/api/dni/${dni}?api_token=${this.API_TOKEN}`;
    const { data } = await axios.get(url);

    return {
      tipo: 'dni',
      numero: data.data.numero,
      nombres: data.data.nombres,
      apellido_paterno: data.data.apellido_paterno,
      apellido_materno: data.data.apellido_materno,
    };
  }

  private async consultarRuc(ruc: string) {
    const url = `https://my.apidev.pro/api/ruc/${ruc}?api_token=${this.API_TOKEN}`;
    const { data } = await axios.get(url);

    return {
      tipo: 'ruc',
      ruc: data.data.ruc,
      razon_social: data.data.nombre_o_razon_social,
      estado: data.data.estado,
    };
  }
}