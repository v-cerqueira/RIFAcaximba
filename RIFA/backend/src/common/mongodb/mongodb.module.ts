import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongoDBService } from './mongodb.service';

@Module({
  imports: [ConfigModule],
  providers: [MongoDBService],
  exports: [MongoDBService],
})
export class MongoDBModule {}
