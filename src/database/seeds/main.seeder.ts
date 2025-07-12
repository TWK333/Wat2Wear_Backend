import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import UsersSeeder from './001-users.seeder';

export default class MainSeeder implements Seeder {
  public async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<void> {
    console.log('🚀 Starting database seeding...');

    // Run only the users seeder
    const seeders = [new UsersSeeder()];

    for (const seeder of seeders) {
      console.log(`📦 Running ${seeder.constructor.name}...`);
      await seeder.run(dataSource, factoryManager);
    }

    console.log('🎉 Database seeding completed successfully!');
  }
}
