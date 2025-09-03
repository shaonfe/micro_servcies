import { Controller, Get } from '@nestjs/common';
import { UpdateServiceService } from './update-service.service';

@Controller()
export class UpdateServiceController {
  constructor(private readonly updateServiceService: UpdateServiceService) {}

  @Get()
  getHello(): string {
    return this.updateServiceService.getHello();
  }
}
