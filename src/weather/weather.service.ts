import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class WeatherService {
  async checkThermalInversion(lat: number, lon: number) {
    const rawData = await this.fetchRawWeather(lat, lon);

    const inversion = rawData.some(r => r.upper > r.surface);

    return {
      data: rawData,
      inversion,
    };
  }

  async fetchRawWeather(lat: number, lon: number): Promise<{ hour: string; surface: number; upper: number }[]> {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,temperature_850hPa&timezone=auto`;

    try {
      const response = await axios.get(url);
      const data = response.data.hourly;

      const now = new Date();
      const next24h = new Date(now.getTime() + 24 * 60 * 60 * 1000);

      const filteredData: { hour: string; surface: number; upper: number }[] = [];

      for (let i = 0; i < data.time.length; i++) {
        const entryTime = new Date(data.time[i]);
        if (entryTime >= now && entryTime <= next24h) {
          filteredData.push({
            hour: data.time[i],
            surface: data.temperature_2m[i],
            upper: data.temperature_850hPa[i],
          });
        }
      }

      // Seleciona apenas os dados a cada 3 horas
      const spacedData = filteredData.filter((_, index) => index % 3 === 0);

      return spacedData;
    } catch (error) {
      throw new Error('Erro ao buscar dados meteorológicos');
    }
  }
}
