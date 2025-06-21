import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateImageUrlColumnInUsersTable1750537120204
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.renameColumn('users', 'image_url', 'image_path');
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.renameColumn('users', 'image_path', 'image_url');
  }
}
