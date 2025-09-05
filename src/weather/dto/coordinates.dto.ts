import { IsNumber, IsNotEmpty } from 'class-validator';

export class CoordinatesDto {
  @IsNumber()
  @IsNotEmpty()
  latitude: number;

  @IsNumber()
  @IsNotEmpty()
  longitude: number;
}
