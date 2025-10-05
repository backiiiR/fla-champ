import { Nothing, Role, jwtPayload } from '@common/index';
import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { ObjectId } from 'mongodb';
import GroupProvider from './group.service.js';
import UserProvider from './user.service.js';

@Injectable()
export default class GroupUserProvider {
  @Inject() private readonly userService: UserProvider;
  @Inject() private readonly groupService: GroupProvider;
  @Inject() private readonly jwtService: JwtService;
  @Inject() private readonly configService: ConfigService;

  async removeUserFromGroup(userId: ObjectId, groupId: ObjectId): Promise<Nothing> {
    await this.groupService.removeMemberFromGroup(userId, groupId);
    await this.userService.removeGroupFromUser(userId, groupId);
  }

  async addUserToGroup(userId: ObjectId, groupId: ObjectId, memberName: string, role?: Role): Promise<Nothing> {
    if (!this.groupService.doesGroupExist(groupId)) throw new BadRequestException('Group does not exist!');

    await this.userService.addGroupToUser(userId, groupId);
    await this.groupService.addGroupMember(userId, groupId, memberName, role ? role : Role.MEMBER);
  }

  async addUserToGroupByToken(token: string, userId: ObjectId, memberName: string): Promise<Nothing> {
    const payload: jwtPayload = await this.jwtService.verifyAsync(token, {
      secret: this.configService.get('app.jwt.secret'),
    });

    await this.addUserToGroup(userId, ObjectId.createFromHexString(payload._id), memberName);
  }

  async updateUserFromGroup(
    userId: ObjectId,
    groupId: ObjectId,
    patch: {
      memberName?: string;
      role?: Role;
    },
  ): Promise<Nothing> {
    await this.groupService.updateGroupMember(userId, groupId, patch);
  }
}
