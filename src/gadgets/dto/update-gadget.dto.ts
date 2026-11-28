import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, Max, Min } from 'class-validator';

export class UpdateGadgetDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  readonly title?: string;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  readonly price?: number;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  readonly cpu?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(60)
  readonly warrantyMonths?: number;

  @IsOptional()
  @IsInt()
  @Min(2)
  readonly ramGb?: number;
}