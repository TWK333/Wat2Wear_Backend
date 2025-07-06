import { Exclude } from 'class-transformer';

import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { UserSetting } from '../../user-settings/entities/user-setting.entity';
import { ClothingItem } from '../../clothing-items/entities/clothing-item.entity';
import { Outfit } from '../../outfits/entities/outfit.entity';
import { OutfitSchedule } from '../../outfit-schedules/entities/outfit-schedule.entity';
import { Notification } from '../../notifications/entities/notification.entity';

@Entity({ name: 'users' })
export class User {
  public static readonly path_name = 'wat2wear/profiles';

  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id: number;

  @Column({ type: 'varchar', length: 255, nullable: false })
  name: string;

  @Column({ type: 'varchar', length: 255, unique: true, nullable: false })
  email: string;

  @Exclude()
  @Column({ type: 'varchar', length: 255, nullable: false })
  password: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  imageUrl: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  imageFileId: string;

  @Exclude()
  @Column({ type: 'varchar', length: 255, nullable: true })
  refreshToken: string;

  @Column({ type: 'jsonb', nullable: true })
  details?: object;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deletedAt: Date;

  @OneToOne(() => UserSetting, (userSettings) => userSettings.user)
  settings: UserSetting;

  @OneToMany(() => Outfit, (outfit) => outfit.user)
  outfits?: Outfit[];

  @OneToMany(() => ClothingItem, (clothingItem) => clothingItem.user)
  clothingItems?: ClothingItem[];

  @OneToMany(() => Notification, (notification) => notification.user)
  notifications?: Notification[];

  @OneToMany(() => OutfitSchedule, (outfitSchedule) => outfitSchedule.user)
  outfitSchedules?: OutfitSchedule[];
}
