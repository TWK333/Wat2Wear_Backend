import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class CreateNewImageFileIdColumnToClothingItemTable1750268533667
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumn(
      'clothing_items',
      new TableColumn({
        name: 'image_file_id',
        type: 'varchar',
        length: '255',
        isNullable: false,
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumn('clothing_items', 'image_file_id');
  }
}
