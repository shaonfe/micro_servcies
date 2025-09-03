import { Module } from '@nestjs/common';
import { RsvpServiceController } from './rsvp-service.controller';
import { RsvpServiceService } from './rsvp-service.service';

@Module({
  imports: [],
  controllers: [RsvpServiceController],
  providers: [RsvpServiceService],
})
export class RsvpServiceModule {}
