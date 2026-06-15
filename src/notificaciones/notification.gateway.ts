import { WebSocketGateway, WebSocketServer, SubscribeMessage } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({ cors: true })
export class NotificationGateway {
  @WebSocketServer()
  server: Server;

  @SubscribeMessage('join')
  handleJoin(client: any, payload: { userId: number }) {
    client.join(`user-${payload.userId}`);
  }

  notifyUser(userId: number, payload: any) {
    this.server.to(`user-${userId}`).emit('notificacion', payload);
  }
}
