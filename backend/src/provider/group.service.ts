import {
  CollectionName,
  DB_Group,
  DB_GroupChat,
  DB_GroupHistory,
  DB_GroupRepetitiveSchedule,
  DB_GroupSchedule,
  Reaction,
  Role,
} from '@common/index';
import { BadRequestException, Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Collection, Db, ObjectId } from 'mongodb';
import { InjectDb } from 'nest-mongodb';
import { DRP_CreateGroup, DRP_GroupHistory } from '../types/group.dto.js';
import { DR_GroupToken } from '../types/user.dto.js';
import UserProvider from './user.service.js';

@Injectable()
export default class GroupProvider implements OnModuleInit {
  @Inject() private readonly userService: UserProvider;
  @Inject() private readonly jwtService: JwtService;
  @InjectDb() private readonly db: Db;

  private collection: Collection<DB_Group>;

  public async onModuleInit() {
    this.collection = this.db.collection(CollectionName.GROUP);
  }

  public async doesGroupExist(_id: ObjectId): Promise<boolean> {
    return (await this.collection.countDocuments({ _id }, { limit: 1 })) === 1;
  }

  public async createGroup(name: string, memberName: string, userId: ObjectId): Promise<DRP_CreateGroup> {
    const res = await this.collection.insertOne({
      _id: new ObjectId(),
      name,
      members: [
        {
          userId: userId,
          memberName: memberName,
          role: Role.ADMIN,
        },
      ],
      chat: [],
      history: [],
      schedules: [],
    });

    await this.userService.addGroupToUser(new ObjectId(userId), res.insertedId);

    return { _id: res.insertedId };
  }

  public async getGroup(_id: ObjectId): Promise<DB_Group> {
    const doc = await this.collection.findOne({ _id });
    doc._id = doc._id.toHexString() as any;
    return doc;
  }

  public async addGroupMember(userId: ObjectId, groupId: ObjectId, memberName: string, Role: Role) {
    // check if group already has member with userId
    if ((await this.collection.countDocuments({ _id: groupId, 'members.userId': userId }, { limit: 1 })) === 0)
      await this.collection.updateOne(
        { _id: groupId },
        {
          $push: {
            members: {
              userId,
              memberName,
              role: Role,
            },
          },
        },
      );
  }

  public async updateGroupMember(userId: ObjectId, groupId: ObjectId, patch: { memberName?: string; role?: Role }) {
    await this.collection.updateOne(
      { _id: groupId, 'members.userId': userId },
      {
        $set: {
          ...(patch.memberName && { 'members.$.memberName': patch.memberName }),
          ...(patch.role && { 'members.$.role': patch.role }),
        },
      },
    );
  }

  public async getGroupToken(groupId: ObjectId): Promise<DR_GroupToken> {
    const jwt = await this.jwtService.signAsync({
      _id: groupId.toHexString(),
    });

    return { access_token: jwt };
  }

  public async removeMemberFromGroup(userId: ObjectId, groupId: ObjectId) {
    const groupMembers = (await this.collection.findOne({ _id: groupId }, { projection: { members: 1 } })).members;

    // If the last admin user is deleted, delete the group, else delete the user from the group
    if (
      groupMembers.find((item) => userId.equals(item.userId)).role === Role.ADMIN &&
      groupMembers.filter((item) => item.role === Role.ADMIN).length === 1
    )
      await this.collection.deleteOne({ _id: groupId });
    else
      await this.collection.updateOne(
        { _id: groupId },
        {
          $pull: {
            members: {
              userId: userId,
            },
          },
        },
      );
  }

  public async addHistoryElement(_id: ObjectId, historyElement: Omit<DB_GroupHistory, 'historyId'>) {
    await this.collection.updateOne(
      { _id },
      {
        $push: {
          history: { ...historyElement, historyId: new ObjectId() },
        },
      },
    );
  }

  public async getGroupHistory(_id: ObjectId): Promise<DRP_GroupHistory[]> {
    return (await this.collection.findOne({ _id }, { projection: { history: 1 } }))?.history;
  }

  public async deleteGroupHistoryElement(_id: ObjectId, historyId: ObjectId) {
    await this.collection.updateOne(
      { _id },
      {
        $pull: {
          history: {
            historyId,
          },
        },
      },
    );
  }

  public async updateGroupName(_id: ObjectId, name: string) {
    await this.collection.updateOne({ _id }, { $set: { name } });
  }

  public async deleteGroup(_id: ObjectId) {
    await this.collection.deleteOne({ _id });
    await this.userService.removeGroupFromAllUsers(_id);
  }

  public async getGroupChat(_id: ObjectId) {
    return (await this.collection.findOne({ _id }, { projection: { chat: 1 } }))?.chat;
  }

  public async getGroupSchedules(_id: ObjectId) {
    return (await this.collection.findOne({ _id }, { projection: { schedules: 1 } }))?.schedules;
  }

  public async addGroupChatMessage(_id: ObjectId, chatElement: DB_GroupChat) {
    await this.collection.updateOne(
      { _id },
      {
        $push: {
          chat: chatElement,
        },
      },
    );
  }

  public async addGroupSchedule(
    _id: ObjectId,
    scheduleElement: Omit<DB_GroupSchedule, 'repetitiveId' | 'scheduleId' | 'reactions'>,
    repetitiveId?: ObjectId,
  ) {
    await this.collection.updateOne(
      { _id },
      {
        $push: {
          schedules: { ...scheduleElement, scheduleId: new ObjectId(), repetitiveId, reactions: [] },
        },
      },
    );
  }

  public async updateGroupSchedule(_id: ObjectId, scheduleId: ObjectId, scheduleElement: Partial<DB_GroupSchedule>) {
    await this.collection.updateOne(
      { _id, 'schedules.scheduleId': scheduleId },
      {
        $set: {
          'schedules.$': { ...scheduleElement, scheduleId },
        },
      },
    );
  }

  public async deleteGroupScheduleElement(_id: ObjectId, scheduleId: ObjectId, delRepetitive: boolean = false) {
    if (delRepetitive) {
      const scheduleElement = await this.collection.findOne(
        { _id, 'schedules.scheduleId': scheduleId },
        { projection: { 'schedules.$': 1 } },
      );

      if (!scheduleElement) throw new BadRequestException('Schedule not found!');

      await this.collection.updateOne(
        { _id },
        {
          $pull: {
            schedules: {
              repetitiveId: scheduleElement.schedules[0].repetitiveId,
              date: { $gte: new Date() }, // Add condition to filter by date greater than now
            } as any,
          },
        },
      );
    } else {
      await this.collection.updateOne(
        { _id },
        {
          $pull: {
            schedules: {
              scheduleId,
            },
          },
        },
      );
    }
  }

  public async addGroupRepetitiveSchedule(
    _id: ObjectId,
    repetitiveScheduleElement: Omit<DB_GroupRepetitiveSchedule, 'repetitiveId' | 'scheduleId' | 'reactions'>,
  ) {
    const newObjectId = new ObjectId();

    for (
      let date = repetitiveScheduleElement.startDate;
      date <= repetitiveScheduleElement.endDate;
      date.setDate(date.getDate() + repetitiveScheduleElement.dayInterval)
    ) {
      await this.addGroupSchedule(_id, { ...repetitiveScheduleElement, date }, newObjectId);
    }
  }

  public async putScheduleReaction(_id: ObjectId, userId: ObjectId, scheduleId: ObjectId, reaction: Reaction) {
    const existingSchedule = await this.collection.findOne({
      _id: _id,
      'schedules.scheduleId': scheduleId,
    });

    if (existingSchedule) {
      const existingReaction = existingSchedule.schedules.find(
        (schedule) => schedule.scheduleId.equals(scheduleId) && schedule.reactions.some((r) => r.userId.equals(userId)),
      );

      if (existingReaction) {
        // Update existing reaction
        await this.collection.updateOne(
          {
            _id: _id,
            'schedules.scheduleId': scheduleId,
            'schedules.reactions.userId': userId,
          },
          {
            $set: {
              'schedules.$[outer].reactions.$[inner].reaction': reaction,
            },
          },
          {
            arrayFilters: [{ 'outer.scheduleId': scheduleId }, { 'inner.userId': userId }],
          },
        );
      } else {
        // Add new reaction
        await this.collection.updateOne(
          {
            _id: _id,
            'schedules.scheduleId': scheduleId,
          },
          {
            $push: {
              'schedules.$.reactions': { userId, reaction },
            },
          },
        );
      }
    }
  }

  public async getGroupName(_id: ObjectId): Promise<string> {
    return (await this.collection.findOne({ _id }, { projection: { name: 1 } }))?.name;
  }
}
