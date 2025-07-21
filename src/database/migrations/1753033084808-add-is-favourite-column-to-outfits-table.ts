import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class AddIsFavouriteColumnToOutfitsTable1753033084808
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumns('outfits', [
      new TableColumn({
        name: 'is_favourite',
        type: 'boolean',
        default: false,
        isNullable: false,
      }),
    ]);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumns('outfits', ['is_favourite']);
  }
}
