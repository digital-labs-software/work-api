import { Test, TestingModule } from '@nestjs/testing';
import { GeolocalizacionController } from './geolocalizacion.controller';

describe('GeolocalizacionController', () => {
  let controller: GeolocalizacionController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GeolocalizacionController],
    }).compile();

    controller = module.get<GeolocalizacionController>(GeolocalizacionController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
