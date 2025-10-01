import 'reflect-metadata';
import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
dotenv.config();

const hasUrl = !!process.env.DATABASE_URL;

export default new DataSource({
  type: 'postgres',
  ...(hasUrl
    ? { url: process.env.DATABASE_URL }
    : {
        host: process.env.DATABASE_HOST ?? 'localhost',
        port: Number(process.env.DATABASE_PORT ?? 5432),
        username: process.env.DATABASE_USER ?? 'postgres',
        password: process.env.DATABASE_PASSWORD ?? 'postgres',
        database: process.env.DATABASE_NAME ?? 'task-management',
      }),
  entities: [__dirname + '/**/*.entity.{ts,js}'], // ← ÖNEMLİ
  migrations: [__dirname + '/migrations/*.{ts,js}'],
});
