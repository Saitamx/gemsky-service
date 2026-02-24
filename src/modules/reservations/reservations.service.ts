import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Reservation } from '../../entities/reservation.entity';
import { Product } from '../../entities/product.entity';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { ProductStatus } from '../../entities/product.entity';

@Injectable()
export class ReservationsService {
  constructor(
    @InjectRepository(Reservation)
    private reservationsRepository: Repository<Reservation>,
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
  ) {}

  async create(createReservationDto: CreateReservationDto): Promise<Reservation> {
    const product = await this.productsRepository.findOne({
      where: { id: createReservationDto.productId },
    });

    if (!product) {
      throw new NotFoundException(`Producto con ID ${createReservationDto.productId} no encontrado`);
    }

    if (!product.isActive) {
      throw new BadRequestException('El producto no está disponible');
    }

    if (product.status === ProductStatus.SOLD) {
      throw new BadRequestException('El producto ya fue vendido');
    }

    const reservation = this.reservationsRepository.create(createReservationDto);
    const savedReservation = await this.reservationsRepository.save(reservation);

    // Actualizar el estado del producto a reservado
    product.status = ProductStatus.RESERVED;
    await this.productsRepository.save(product);

    return savedReservation;
  }

  async findAll(): Promise<Reservation[]> {
    return this.reservationsRepository.find({
      relations: ['product'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Reservation> {
    const reservation = await this.reservationsRepository.findOne({
      where: { id },
      relations: ['product'],
    });
    if (!reservation) {
      throw new NotFoundException(`Reserva con ID ${id} no encontrada`);
    }
    return reservation;
  }

  async markAsContacted(id: string): Promise<Reservation> {
    const reservation = await this.findOne(id);
    reservation.contacted = true;
    return this.reservationsRepository.save(reservation);
  }

  async remove(id: string): Promise<void> {
    const reservation = await this.findOne(id);
    await this.reservationsRepository.remove(reservation);
  }
}
