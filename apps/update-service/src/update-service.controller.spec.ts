import { Test, TestingModule } from '@nestjs/testing';
import { UpdateServiceController } from './update-service.controller';
import { UpdateServiceService } from './update-service.service';

describe('UpdateServiceController', () => {
  let updateServiceController: UpdateServiceController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [UpdateServiceController],
      providers: [UpdateServiceService],
    }).compile();

    updateServiceController = app.get<UpdateServiceController>(UpdateServiceController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(updateServiceController.getHello()).toBe('Hello World!');
    });
  });
});
