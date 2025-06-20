import 'dotenv/config';
import { CustomNamingStrategy } from 'src/database/naming-strategies/custom-naming-strategies';
import { DataSourceOptions } from 'typeorm';
import { SeederOptions } from 'typeorm-extension';

const productionDatabaseConfig: DataSourceOptions & SeederOptions = {
  type: process.env.DB_TYPE as any,
  url: process.env.DB_URL,
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT ?? '5432', 10),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  migrations: [__dirname + '/../database/migrations/**/*{.ts,.js}'],
  seeds: ['src/database/seeds/*{.ts,.js}'],
  namingStrategy: new CustomNamingStrategy(),
};

export default productionDatabaseConfig;
