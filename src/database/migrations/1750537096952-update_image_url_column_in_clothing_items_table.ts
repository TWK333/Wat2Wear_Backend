import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateImageUrlColumnInClothingItemsTable1750537096952
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.renameColumn('clothing_items', 'image_url', 'image_path');
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.renameColumn('clothing_items', 'image_path', 'image_url');
  }
}
