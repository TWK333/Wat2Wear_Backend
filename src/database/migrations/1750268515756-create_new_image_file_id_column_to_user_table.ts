import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class CreateNewImageFileIdColumnToUserTable1750268515756
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumn(
      'users',
      new TableColumn({
        name: 'image_file_id',
        type: 'varchar',
        length: '255',
        isNullable: false,
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumn('users', 'image_file_id');
  }
}
