import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { ThrottlerModule } from '@nestjs/throttler';
import { MongoModule } from 'nest-mongodb';
import configuration from './configuration.js';
import { AppController } from './controller/app.controller.js';
import GroupController from './controller/group.controller.js';
import HealthCheckController from './controller/healthcheck.controller.js';
import UserController from './controller/user.controller.js';
import GroupProvider from './provider/group.service.js';
import RelGroupUserProvider from './provider/group.user.service.js';
import UserProvider from './provider/user.service.js';
import AppService from './service/app.service.js';
import DbInitService from './service/db-init.service.js';
import PasswordService from './service/password.service.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [async () => configuration()],
      ignoreEnvFile: false,
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 1000,
        limit: 1,
      },
    ]),
    MongoModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        connectionName: 'default',
        uri: config.get('db.mongo.url'),
        dbName: config.get('db.mongo.database'),
        clientOptions: {},
      }),
    }),
    JwtModule.registerAsync({
      global: true,
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get('app.jwt.secret'),
        signOptions: {
          expiresIn: configService.get('app.jwt.expiresIn'),
        },
      }),
    }),
  ],
  controllers: [AppController, HealthCheckController, UserController, GroupController],
  providers: [AppService, PasswordService, UserProvider, GroupProvider, RelGroupUserProvider, DbInitService],
})
export default class AppModule {}
