import { Test, TestingModule } from '@nestjs/testing';
import { RsvpServiceController } from './rsvp-service.controller';
import { RsvpServiceService } from './rsvp-service.service';

describe('RsvpServiceController', () => {
  let rsvpServiceController: RsvpServiceController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [RsvpServiceController],
      providers: [RsvpServiceService],
    }).compile();

    rsvpServiceController = app.get<RsvpServiceController>(RsvpServiceController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(rsvpServiceController.getHello()).toBe('Hello World!');
    });
  });
});
