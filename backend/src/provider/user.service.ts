import { CollectionName, DB_User, jwtPayload } from '@common/index';
import { BadRequestException, Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Collection, Db, ObjectId } from 'mongodb';
import { InjectDb } from 'nest-mongodb';
import PasswordService from '../service/password.service.js';
import { DRP_UserInfo, DRP_UserRegister, DRQ_RegisterUser, DRQ_UpdateUser } from '../types/user.dto.js';

@Injectable()
export default class UserProvider implements OnModuleInit {
  @Inject() private readonly pwService: PasswordService;
  @Inject() private readonly jwtService: JwtService;
  @InjectDb() private readonly db: Db;

  private collection: Collection<DB_User>;

  public async onModuleInit() {
    this.collection = this.db.collection(CollectionName.USER);
  }

  public async getUser(_id: ObjectId): Promise<DRP_UserInfo> {
    const doc = await this.collection.findOne({ _id }, { projection: { _id: 1, email: 1, groupIds: 1 } });
    doc._id = doc._id.toHexString() as any;
    return doc as unknown as DRP_UserInfo;
  }

  public async registerUser(input: DRQ_RegisterUser): Promise<DRP_UserRegister> {
    if (await this.collection.countDocuments({ email: input.email }, { limit: 1 }))
      throw new BadRequestException('User already exists!');

    const res = await this.collection.insertOne({
      _id: new ObjectId(),
      email: input.email,
      password: await this.pwService.hashPassword(input.password),
    });

    const jwt = await this.jwtService.signAsync({
      _id: res.insertedId.toHexString(),
    } as jwtPayload);

    return { access_token: jwt };
  }

  public async loginUser(input: DRQ_RegisterUser): Promise<DRP_UserRegister> {
    const user = await this.collection.findOne({ email: input.email }, { projection: { _id: 1, password: 1 } });
    if (!user) throw new BadRequestException('User not found!');
    const verify = await this.pwService.verifyPassword(input.password, user.password);
    if (!verify) throw new BadRequestException('Username or password is incorrect!');

    const jwt = await this.jwtService.signAsync({
      _id: user._id.toHexString(),
    });

    return { access_token: jwt };
  }

  public async updateUser(_id: ObjectId, input: DRQ_UpdateUser): Promise<void> {
    await this.collection.updateOne(
      { _id },
      {
        $set: {
          ...(input.email ? { email: input.email } : {}),
          ...(input.password ? { password: await this.pwService.hashPassword(input.password) } : {}),
          ...(input.groupIds ? { groupIds: input.groupIds.map((id) => new ObjectId(id)) } : {}),
        },
      },
    );
  }

  public async deleteUser(_id: ObjectId): Promise<void> {
    // TODO what todo with dead groups? op1 -> delete all groups where user is the only member or admin
    await this.collection.deleteOne({ _id });
  }

  public async addGroupToUser(userId: ObjectId, groupId: ObjectId) {
    if (!(await this.collection.countDocuments({ _id: userId }, { limit: 1 }))) throw new BadRequestException('User not found!');
    if ((await this.collection.countDocuments({ _id: userId, groupIds: groupId }, { limit: 1 })) === 0) {
      await this.collection.updateOne(
        { _id: userId },
        {
          $push: {
            groupIds: groupId,
          },
        },
      );
    }
  }

  public async removeGroupFromUser(userId: ObjectId, groupId: ObjectId) {
    await this.collection.updateMany(
      { _id: userId },
      {
        $pull: {
          groupIds: groupId,
        },
      },
    );
  }

  public async removeGroupFromAllUsers(groupId: ObjectId) {
    await this.collection.updateMany(
      { groupIds: groupId },
      {
        $pull: {
          groupIds: groupId,
        },
      },
    );
  }
}
