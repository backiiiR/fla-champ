import { CollectionName } from '@common/index';
import { Injectable } from '@nestjs/common';
import { Db } from 'mongodb';
import { InjectDb } from 'nest-mongodb';

@Injectable()
export default class DbInitService {
  @InjectDb() private readonly db: Db;

  public async createCollections() {
    for await (const collectionName of Object.values(CollectionName)) {
      await this.db.createCollection(collectionName);
    }
  }
}
