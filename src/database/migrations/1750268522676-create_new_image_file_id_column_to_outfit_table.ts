import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class CreateNewImageFileIdColumnToOutfitTable1750268522676
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumn(
      'outfits',
      new TableColumn({
        name: 'image_file_id',
        type: 'varchar',
        length: '255',
        isNullable: false,
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumn('outfits', 'image_file_id');
  }
}
