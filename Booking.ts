import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from './User';
import { Forwarder } from './Forwarder';

export enum BookingStatus {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
  REJECTED = 'rejected',
  COMPLETED = 'completed',
}

@Entity('bookings')
export class Booking {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  shipperId!: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'shipperId' })
  shipper!: User;

  @Column({ type: 'uuid' })
  forwarderId!: string;

  @ManyToOne(() => Forwarder)
  @JoinColumn({ name: 'forwarderId' })
  forwarder!: Forwarder;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  cargoWeight!: number;

  @Column({ type: 'varchar', length: 100 })
  serviceType!: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  containerType?: string;

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @Column({ type: 'decimal', precision: 10, scale: 8, nullable: true })
  originLat?: number;

  @Column({ type: 'decimal', precision: 11, scale: 8, nullable: true })
  originLng?: number;

  @Column({ type: 'decimal', precision: 10, scale: 8, nullable: true })
  destLat?: number;

  @Column({ type: 'decimal', precision: 11, scale: 8, nullable: true })
  destLng?: number;

  @Column({ type: 'enum', enum: BookingStatus, default: BookingStatus.PENDING })
  status!: BookingStatus;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
