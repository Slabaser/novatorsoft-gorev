import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TasksModule } from './tasks/tasks.module';
import { AuthModule } from './auth/auth.module';
import { HealthController } from './health/health.controller';

@Module({
  imports: [
    // .env yükle (global)
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env'],
    }),

    // TypeORM: DATABASE_URL varsa onu kullan; yoksa tek tek alanlardan kur
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (cfg: ConfigService) => {
        const sync =
          cfg.get<boolean>('TYPEORM_SYNC') === true ||
          cfg.get<string>('TYPEORM_SYNC') === 'true';

        const url = cfg.get<string>('DATABASE_URL');

        // (İsteğe bağlı) prod ortamında SSL kullanmak istersen:
        // const useSSL = cfg.get<string>('DB_SSL') === 'true';

        return url
          ? {
              type: 'postgres' as const,
              url,
              autoLoadEntities: true,
              synchronize: sync,
              // ssl: useSSL ? { rejectUnauthorized: false } : false,
            }
          : {
              type: 'postgres' as const,
              host: cfg.get<string>('DATABASE_HOST', 'localhost'),
              port: parseInt(cfg.get<string>('DATABASE_PORT', '5432'), 10),
              username: cfg.get<string>('DATABASE_USER', 'postgres'),
              password: cfg.get<string>('DATABASE_PASSWORD', 'postgres'),
              database: cfg.get<string>('DATABASE_NAME', 'task-management'),
              autoLoadEntities: true,
              synchronize: sync,
              // ssl: useSSL ? { rejectUnauthorized: false } : false,
            };
      },
    }),

    // Feature modüller
    TasksModule,
    AuthModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
