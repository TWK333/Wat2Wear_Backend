import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
} from 'typeorm';

export class CreateOutfitClothingItemsTable1750176547743
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'outfit_clothing_items',
        columns: [
          {
            name: 'outfit_id',
            type: 'bigint',
            unsigned: true,
            isNullable: false,
            isPrimary: true,
          },
          {
            name: 'clothing_item_id',
            type: 'bigint',
            unsigned: true,
            isNullable: false,
            isPrimary: true,
          },
        ],
      }),
      true,
    );

    await queryRunner.createForeignKeys('outfit_clothing_items', [
      new TableForeignKey({
        columnNames: ['outfit_id'],
        referencedColumnNames: ['id'],
        referencedTableName: 'outfits',
        onDelete: 'CASCADE',
      }),
      new TableForeignKey({
        columnNames: ['clothing_item_id'],
        referencedColumnNames: ['id'],
        referencedTableName: 'clothing_items',
        onDelete: 'CASCADE',
      }),
    ]);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('outfit_clothing_items');
  }
}
