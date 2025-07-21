import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { OutfitSchedule } from '../../outfit-schedules/entities/outfit-schedule.entity';
import { User } from '../../users/entities/user.entity';
import { ClothingItem } from '../../clothing-items/entities/clothing-item.entity';

@Entity({ name: 'outfits' })
export class Outfit {
  public static path_name = 'wat2wear/outfits';

  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id: number;

  @Column({ type: 'varchar', length: 255, nullable: false })
  imageUrl: string;

  @Column({ type: 'varchar', length: 255, nullable: false })
  imageFileId: string;

  @Column({ type: 'boolean', default: false })
  isFavourite: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deletedAt: Date;

  @ManyToOne(() => User, (user) => user.outfits)
  @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
  user: User;

  @OneToMany(() => OutfitSchedule, (outfitSchedule) => outfitSchedule.outfit)
  outfitSchedules?: OutfitSchedule[];

  @ManyToMany(() => ClothingItem, (clothingItem) => clothingItem.outfits)
  @JoinTable({
    name: 'outfit_clothing_items',
    joinColumn: {
      name: 'outfit_id',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'clothing_item_id',
      referencedColumnName: 'id',
    },
  })
  clothingItems: ClothingItem[];
}
