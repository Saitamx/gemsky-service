import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Product } from './product.entity';

@Entity('reservations')
export class Reservation {
  @ApiProperty({ example: '1', description: 'ID de la reserva' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ example: 'Juan Pérez', description: 'Nombre del cliente' })
  @Column({ type: 'varchar', length: 255 })
  customerName: string;

  @ApiProperty({ example: 'juan@example.com', description: 'Email del cliente' })
  @Column({ type: 'varchar', length: 255 })
  customerEmail: string;

  @ApiProperty({ example: '+56912345678', description: 'Teléfono del cliente' })
  @Column({ type: 'varchar', length: 50 })
  customerPhone: string;

  @ApiProperty({ example: 'Notas adicionales', description: 'Notas de la reserva' })
  @Column({ type: 'text', nullable: true })
  notes: string;

  @ApiProperty({ example: '1', description: 'ID del producto' })
  @Column({ type: 'uuid' })
  productId: string;

  @ManyToOne(() => Product, (product) => product.reservations)
  @JoinColumn({ name: 'productId' })
  product: Product;

  @ApiProperty({ example: false, description: 'Si la reserva fue contactada' })
  @Column({ type: 'boolean', default: false })
  contacted: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
