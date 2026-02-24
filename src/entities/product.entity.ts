import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Reservation } from './reservation.entity';

export enum ProductCategory {
  BRACELET = 'pulsera',
  RING = 'anillo',
  EARRING = 'pendiente',
  NECKLACE = 'collar',
  BROOCH = 'broche',
  WATCH = 'reloj',
  OTHER = 'otro',
}

export enum ProductStatus {
  AVAILABLE = 'disponible',
  RESERVED = 'reservado',
  SOLD = 'vendido',
  INACTIVE = 'inactivo',
}

@Entity('products')
export class Product {
  @ApiProperty({ example: '1', description: 'ID del producto' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ example: 'Pulsera de Plata', description: 'Nombre del producto' })
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @ApiProperty({ example: 'Hermosa pulsera de plata 925', description: 'Descripción del producto' })
  @Column({ type: 'text', nullable: true })
  description: string;

  @ApiProperty({ example: 15000, description: 'Precio del producto' })
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @ApiProperty({
    example: 'pulsera',
    description: 'Categoría del producto',
    enum: ProductCategory,
  })
  @Column({
    type: 'enum',
    enum: ProductCategory,
    default: ProductCategory.OTHER,
  })
  category: ProductCategory;

  @ApiProperty({
    example: 'disponible',
    description: 'Estado del producto',
    enum: ProductStatus,
  })
  @Column({
    type: 'enum',
    enum: ProductStatus,
    default: ProductStatus.AVAILABLE,
  })
  status: ProductStatus;

  @ApiProperty({ example: 'https://example.com/image.jpg', description: 'URL de la imagen' })
  @Column({ type: 'varchar', length: 500, nullable: true })
  imageUrl: string;

  @ApiProperty({ example: true, description: 'Si el producto está activo' })
  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @OneToMany(() => Reservation, (reservation) => reservation.product)
  reservations: Reservation[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
