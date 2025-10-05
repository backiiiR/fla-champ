import { ObjectId } from 'bson';

export interface DB_User {
  _id: ObjectId;
  email: string;
  password: string;
  groupIds?: ObjectId[];
}
