import { runSeeder } from 'typeorm-extension';
import { AppDataSource } from './data-source';
import MainSeeder from './seeds/main.seeder';

async function runSeeders() {
  try {
    console.log('Connecting to database...');
    await AppDataSource.initialize();
    console.log('Database connected successfully');

    console.log('Running seeders...');
    await runSeeder(AppDataSource, MainSeeder);

    console.log('All seeders completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error running seeders:', error);
    process.exit(1);
  }
}

runSeeders();
