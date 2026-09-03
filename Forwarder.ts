import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from './User';

@Entity('forwarders')
export class Forwarder {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  userId!: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user!: User;

  @Column({ type: 'varchar', length: 255 })
  companyName!: string;

  @Column({ type: 'decimal', precision: 10, scale: 8, nullable: true })
  lat?: number;

  @Column({ type: 'decimal', precision: 11, scale: 8, nullable: true })
  lng?: number;

  @Column({ type: 'jsonb', default: '[]' })
  services!: string[]; // ['FCL', 'LCL', 'Reefer', 'Air Cargo', 'Trucking', 'Customs']

  @Column({ type: 'integer', nullable: true })
  capacityTon?: number;

  @Column({ type: 'integer', nullable: true })
  capacityFeu?: number;

  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0 })
  rating!: number;

  @Column({ type: 'jsonb', default: '[]' })
  certificates!: string[];

  @Column({ type: 'jsonb', nullable: true })
  contact?: {
    phone?: string;
    email?: string;
    website?: string;
  };

  @Column({ type: 'integer', default: 0 })
  completedShipments!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
