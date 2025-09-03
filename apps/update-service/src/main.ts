import { NestFactory } from '@nestjs/core';
import { UpdateServiceModule } from './update-service.module';

async function bootstrap() {
  const app = await NestFactory.create(UpdateServiceModule);
  await app.listen(process.env.port ?? 3003);
}
bootstrap();
