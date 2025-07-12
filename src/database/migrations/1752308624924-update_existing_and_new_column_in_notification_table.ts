import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';
import { NotificationType } from '../../notifications/enums/notificationType.enum';

export class UpdateExistingAndNewColumnInNotificationTable1752308624924
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Change type column from varchar to enum
    await queryRunner.changeColumn(
      'notifications',
      'type',
      new TableColumn({
        name: 'type',
        type: 'enum',
        enum: Object.values(NotificationType),
      }),
    );

    // Add status column
    await queryRunner.addColumns('notifications', [
      new TableColumn({
        name: 'title',
        type: 'varchar',
        length: '255',
        isNullable: false,
      }),
      new TableColumn({
        name: 'onesignal_id',
        type: 'varchar',
        length: '255',
        isNullable: false,
      }),
    ]);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Drop status column
    await queryRunner.dropColumns('notifications', ['onesignal_id', 'title']);

    // Revert type column back to varchar
    await queryRunner.changeColumn(
      'notifications',
      'type',
      new TableColumn({
        name: 'type',
        type: 'varchar',
        length: '255',
        isNullable: false,
      }),
    );
  }
}
