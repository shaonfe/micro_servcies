import { Controller, Get } from '@nestjs/common';
import { RsvpServiceService } from './rsvp-service.service';

@Controller()
export class RsvpServiceController {
  constructor(private readonly rsvpServiceService: RsvpServiceService) {}

  @Get()
  getHello(): string {
    return this.rsvpServiceService.getHello();
  }
}
