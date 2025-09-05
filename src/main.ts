import { NestFactory } from '@nestjs/core';
import { WeatherModule } from './weather/weather.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(WeatherModule);
  app.useGlobalPipes(new ValidationPipe());
  await app.listen(process.env.PORT ?? 3005);
}
bootstrap();
