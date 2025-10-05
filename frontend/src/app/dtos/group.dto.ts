import {
  HasKeys,
  IRP_GetGroup,
  IRP_ObjectId,
  IRQ_AddUserGroup,
  IRQ_CreateGroup,
  IRQ_RemoveUserGroup,
  IRQ_UpdateGroup,
  IR_GroupChat,
  IR_GroupHistory,
  IR_GroupMember,
  IR_GroupRepetitiveSchedule,
  IR_GroupSchedule,
  IR_ScheduleReaction,
  Reaction,
  Role,
  Schedule,
} from '@common/index';
import { ObjectId } from 'bson';
import { Transform, Type } from 'class-transformer';

export class DRQ_CreateGroup implements HasKeys<IRQ_CreateGroup> {
  name: string;
  memberName: string;
}

export class DRQ_UpdateGroup implements HasKeys<IRQ_UpdateGroup> {
  name: string;
}

export class DRQ_AddUserGroup implements HasKeys<IRQ_AddUserGroup> {
  @Transform(({ value }) => ObjectId.createFromHexString(value))
  userId: ObjectId;
  role: Role;
  name: string;
}

export class DRQ_RemoveUserGroup implements HasKeys<IRQ_RemoveUserGroup> {
  @Transform(({ value }) => ObjectId.createFromHexString(value))
  userId: ObjectId;
}

export class DR_GroupHistory implements HasKeys<IR_GroupHistory> {
  @Type(() => Date)
  date: Date;
  score: number;
  breakpoints: number[];
  faults: number[];
}

export class DRP_GetGroup implements HasKeys<IRP_GetGroup> {
  @Transform(({ value }) => ObjectId.createFromHexString(value))
  _id: ObjectId;
  name: string;
  @Type(() => DR_GroupMember)
  members: DR_GroupMember[];
  @Type(() => DR_GroupChat)
  chat: DR_GroupChat[];
  @Type(() => DR_GroupHistory)
  history: DR_GroupHistory[];
  @Type(() => DR_GroupSchedule)
  schedules: DR_GroupSchedule[];
  @Type(() => DR_GroupRepetitiveSchedule)
  repetitveSchedules: DR_GroupRepetitiveSchedule[];
}

export class DRP_CreateGroup implements HasKeys<IRP_ObjectId> {
  @Transform(({ value }) => ObjectId.createFromHexString(value))
  _id: ObjectId;
}

export class DR_GroupMember implements HasKeys<IR_GroupMember> {
  @Transform(({ value }) => ObjectId.createFromHexString(value))
  userId: ObjectId;
  memberName: string;
  role: Role;
}

export class DR_GroupChat implements HasKeys<IR_GroupChat> {
  @Transform(({ value }) => ObjectId.createFromHexString(value))
  userId: ObjectId;
  message: string;
  @Type(() => Date)
  date: Date;
}

export class DR_GroupRepetitiveSchedule implements HasKeys<IR_GroupRepetitiveSchedule> {
  comment: string;
  @Type(() => Date)
  date: Date;
  @Type(() => DR_ScheduleReaction)
  reactions: DR_ScheduleReaction[];
  type: Schedule;
  @Type(() => Date)
  startDate: Date;
  @Type(() => Date)
  endDate: Date;
  dayInterval: number;
}

export class DR_GroupSchedule implements HasKeys<IR_GroupSchedule> {
  comment: string;
  @Type(() => Date)
  date: Date;
  @Type(() => DR_ScheduleReaction)
  reactions: DR_ScheduleReaction[];
  @Transform(({ value }) => (value ? ObjectId.createFromHexString(value) : undefined))
  repetitiveId?: ObjectId;
  type: Schedule;
}

export class DR_ScheduleReaction implements HasKeys<IR_ScheduleReaction> {
  @Transform(({ value }) => ObjectId.createFromHexString(value))
  userId: ObjectId;
  reaction: Reaction;
}
