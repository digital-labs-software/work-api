import {
  WebSocketGateway,
  SubscribeMessage,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { GeolocalizacionService } from './geolocalizacion.service';

@WebSocketGateway({
  cors: {
    origin: '*', // ⚠️ cámbialo por el dominio de tu frontend en producción
  },
})
export class GeolocalizacionGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(private readonly geolocalizacionService: GeolocalizacionService) { }

  handleConnection(client: Socket) {
    console.log(`Cliente conectado: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Cliente desconectado: ${client.id}`);
  }

  // 📡 Evento: el cliente envía su ubicación actual
  @SubscribeMessage('enviar_ubicacion')
  async handleUbicacion(
    @MessageBody() data: { id: string; lat: number; lng: number },
    @ConnectedSocket() client: Socket,
  ) {
    // actualiza la ubicación en base de datos
    // await this.geolocalizacionService.saveLiveLocation(data.id, data.lat, data.lng);

    await this.geolocalizacionService.update(data.id, {
      latitude: data.lat,
      longitude: data.lng,
    });

    // retransmite a otros clientes (por ejemplo los que observan el mapa)
    this.server.emit('actualizacion_ubicacion', {
      id: data.id,
      lat: data.lat,
      lng: data.lng,
    });
    // 3. Emitir a los clientes
    this.server.emit('actualizacion_ubicacion', data);
  }
}
