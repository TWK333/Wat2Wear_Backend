import 'dotenv/config';
import { DataSourceOptions } from 'typeorm';
import { SeederOptions } from 'typeorm-extension';
import { CustomNamingStrategy } from '../database/naming-strategies/custom-naming-strategies';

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
  dropSchema: false,
  ssl:
    process.env.NODE_ENV === 'production'
      ? { rejectUnauthorized: false }
      : undefined,
};

export default productionDatabaseConfig;
