import {
  IsString,
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsArray,
  IsInt,
  ArrayNotEmpty,
} from 'class-validator';
export class AddProductDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsInt()
  price: number;

  @IsNotEmpty()
  @IsString()
  description: string;

  @IsNotEmpty()
  @IsString()
  posterImageUrl: string;

  @IsNotEmpty()
  @IsString()
  posterImagePublicId: string;

  @IsOptional()
  @IsString()
  videoUrl: string;

  @IsOptional()
  @IsString()
  videoPublicId: string;

  @IsOptional()
  @IsArray()
  productImages: { imageUrl: string; public_id: string }[];

  @IsNotEmpty()
  @IsArray()
  @ArrayNotEmpty()
  @IsInt({ each: true })
  categories: number[];
}

export class UpdateProductDto extends AddProductDto {
  @IsNumber()
  @IsNotEmpty()
  id: number;
}
