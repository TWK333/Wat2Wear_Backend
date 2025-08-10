import { MigrationInterface, QueryRunner } from 'typeorm';

export class RenameIsFavoriteToIsFavourite1753631059168
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.renameColumn(
      'clothing_items',
      'is_favorite',
      'is_favourite',
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.renameColumn(
      'clothing_items',
      'is_favourite',
      'is_favorite',
    );
  }
}
