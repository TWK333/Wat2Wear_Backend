import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateNotificationStatusColumnInUserSettingsTable1750746823641
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    return queryRunner.renameColumn(
      'user_settings',
      'notification_status',
      'allow_notification',
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    return queryRunner.renameColumn(
      'user_settings',
      'allow_notification',
      'notification_status',
    );
  }
}
