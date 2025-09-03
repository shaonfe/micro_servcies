import { NestFactory } from '@nestjs/core';
import { RsvpServiceModule } from './rsvp-service.module';

async function bootstrap() {
  const app = await NestFactory.create(RsvpServiceModule);
  await app.listen(process.env.port ?? 3002);
}
bootstrap();
