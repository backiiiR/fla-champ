import { HasKeys, IRP_UserInfo, IRP_UserRegister, IRQ_RegisterUser, IRQ_UpdateUser } from '@common/index';
import { ObjectId } from 'bson';
import { Transform } from 'class-transformer';

export class DRQ_RegisterUser implements HasKeys<IRQ_RegisterUser> {
  email: string;
  password: string;
}

export class DRQ_UpdateUser implements HasKeys<IRQ_UpdateUser> {
  email?: string;
  password?: string;
  @Transform(({ value }) => {
    return (value as string[]).map((_id) => ObjectId.createFromHexString(_id));
  })
  groupIds?: ObjectId[];
}

export class DRP_UserInfo implements HasKeys<IRP_UserInfo> {
  @Transform(({ value }) => ObjectId.createFromHexString(value))
  _id: ObjectId;
  email: string;
  @Transform(({ value }) => {
    return (value as string[]).map((_id) => ObjectId.createFromHexString(_id));
  })
  groupIds?: ObjectId[];
}

export class DRP_UserRegister implements HasKeys<IRP_UserRegister> {
  access_token: string;
}
