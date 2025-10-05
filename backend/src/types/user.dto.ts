import { HasKeys, IRP_UserInfo, IRP_UserRegister, IRQ_RegisterUser, IRQ_UpdateUser } from '@common/index';
import { ApiProperty } from '@nestjs/swagger';
import { ObjectId } from 'bson';
import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsOptional, IsString, IsStrongPassword } from 'class-validator';

export class DRQ_RegisterUser implements HasKeys<IRQ_RegisterUser> {
  @IsEmail()
  email: string;
  @IsStrongPassword()
  password: string;
}

export class DRQ_UpdateUser implements HasKeys<IRQ_UpdateUser> {
  @IsOptional()
  @IsEmail()
  email?: string;
  @IsOptional()
  @IsStrongPassword()
  password?: string;
  @ApiProperty({ type: 'string', format: 'ObjectId', example: ['6590423e085413f3d94d6adf'], isArray: true })
  @IsOptional()
  @Transform(({ value }) => {
    return (value as string[]).map((_id) => ObjectId.createFromHexString(_id));
  })
  groupIds?: ObjectId[];
}

export class DRP_UserInfo implements HasKeys<IRP_UserInfo> {
  @ApiProperty({ type: 'string', format: 'ObjectId', example: '6590423e085413f3d94d6adf' })
  @Transform(({ value }) => ObjectId.createFromHexString(value))
  _id: ObjectId;
  email: string;
  @ApiProperty({ type: 'string', format: 'ObjectId', example: ['6590423e085413f3d94d6adf'], isArray: true })
  @Transform(({ value }) => {
    return (value as string[]).map((_id) => ObjectId.createFromHexString(_id));
  })
  groupIds?: ObjectId[];
}

export class DRP_UserRegister implements HasKeys<IRP_UserRegister> {
  access_token: string;
}

export class DR_GroupToken implements HasKeys<IRP_UserRegister> {
  @IsNotEmpty()
  @IsString()
  access_token: string;
}

export class DRQ_GroupTokenWithMemberName implements HasKeys<IRP_UserRegister> {
  @IsNotEmpty()
  @IsString()
  access_token: string;
  @IsNotEmpty()
  @IsString()
  memberName: string;
}
