import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateImageUrlColumnInOutfitsTable1750537110873
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.renameColumn('outfits', 'image_url', 'image_path');
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.renameColumn('outfits', 'image_path', 'image_url');
  }
}
