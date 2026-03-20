import { IsIn, IsNumber, IsOptional, Max, Min } from 'class-validator';
import { Transform } from 'class-transformer';

export class HistoryQueryDto {
  @IsOptional()
  @Transform(({ value }) => Number(value))
  @IsNumber()
  @Min(1)
  @Max(500)
  limit?: number = 60;

  @IsOptional()
  @Transform(({ value }) => Number(value))
  @IsNumber()
  from?: number;

  @IsOptional()
  @Transform(({ value }) => Number(value))
  @IsNumber()
  to?: number;
}