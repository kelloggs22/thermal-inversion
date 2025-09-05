import { Controller, Post, Body } from '@nestjs/common';
import { WeatherService } from './weather.service';
import { CoordinatesDto } from './dto/coordinates.dto';

@Controller('weather')
export class WeatherController {
  constructor(private readonly weatherService: WeatherService) {}

  @Post('inversion-check')
  async checkInversion(@Body() coords: CoordinatesDto) {
    return this.weatherService.checkThermalInversion(coords.latitude, coords.longitude);
  }
}
