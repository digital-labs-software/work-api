import { Test, TestingModule } from '@nestjs/testing';
import { ConversacionesController } from './conversaciones.controller';

describe('ConversacionesController', () => {
  let controller: ConversacionesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ConversacionesController],
    }).compile();

    controller = module.get<ConversacionesController>(ConversacionesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
