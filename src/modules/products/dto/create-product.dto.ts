import { IsString, IsNotEmpty, IsNumber, IsEnum, IsOptional, IsUrl, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ProductCategory, ProductStatus } from '../../../entities/product.entity';

export class CreateProductDto {
  @ApiProperty({ example: 'Pulsera de Plata', description: 'Nombre del producto' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'Hermosa pulsera de plata 925', description: 'Descripción del producto' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: 15000, description: 'Precio del producto' })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({
    example: 'pulsera',
    description: 'Categoría del producto',
    enum: ProductCategory,
  })
  @IsEnum(ProductCategory)
  category: ProductCategory;

  @ApiProperty({
    example: 'disponible',
    description: 'Estado del producto',
    enum: ProductStatus,
    required: false,
  })
  @IsEnum(ProductStatus)
  @IsOptional()
  status?: ProductStatus;

  @ApiProperty({ example: 'https://example.com/image.jpg', description: 'URL de la imagen' })
  @IsUrl()
  @IsOptional()
  imageUrl?: string;
}
