import { IsInt, IsNotEmpty, IsNumber, IsPositive, IsString, Max, Min } from 'class-validator';

export class CreateGadgetDto {
  @IsString()
  @IsNotEmpty()
  readonly title: string;

  @IsNumber()
  @IsPositive()
  readonly price: number;

  @IsString()
  @IsNotEmpty()
  readonly cpu: string;

  @IsInt()
  @Min(1)
  @Max(60)
  readonly warrantyMonths: number;

  @IsInt()
  @Min(2)
  readonly ramGb: number;
}