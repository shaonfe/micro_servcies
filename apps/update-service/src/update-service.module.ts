import { Module } from '@nestjs/common';
import { UpdateServiceController } from './update-service.controller';
import { UpdateServiceService } from './update-service.service';

@Module({
  imports: [],
  controllers: [UpdateServiceController],
  providers: [UpdateServiceService],
})
export class UpdateServiceModule {}
