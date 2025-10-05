import {
  DB_GroupBaseSchedule,
  DB_GroupChat,
  DB_GroupHistory,
  DB_GroupRepetitiveSchedule,
  DB_ScheduleReaction,
  HasKeys,
  IRP_GetGroup,
  IRP_ObjectId,
  IRQ_AddUserGroup,
  IRQ_CreateGroup,
  IRQ_RemoveUserGroup,
  IRQ_UpdateGroup,
  IRQ_UpdateUserGroup,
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
import { ApiProperty } from '@nestjs/swagger';
import { ObjectId } from 'bson';
import { Transform, Type } from 'class-transformer';
import { IsArray, IsDate, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class DRQ_CreateGroup implements HasKeys<IRQ_CreateGroup> {
  @IsString()
  @IsNotEmpty()
  name: string;
  @IsString()
  @IsNotEmpty()
  memberName: string;
}

export class DRQ_UpdateGroup implements HasKeys<IRQ_UpdateGroup> {
  @IsString()
  @IsNotEmpty()
  name: string;
}

export class DRQ_AddUserGroup implements HasKeys<IRQ_AddUserGroup> {
  @ApiProperty({ type: 'string', format: 'ObjectId', example: '6590423e085413f3d94d6adf' })
  @IsNotEmpty()
  @Transform(({ value }) => ObjectId.createFromHexString(value))
  userId: ObjectId;
  @IsEnum(Role)
  role: Role;
  @IsNotEmpty()
  @IsString()
  name: string;
}

export class DRQ_UpdateUserGroup implements HasKeys<IRQ_UpdateUserGroup> {
  @IsOptional()
  @IsNotEmpty()
  @IsString()
  name?: string;
  @IsOptional()
  @IsEnum(Role)
  role?: Role;
}

export class DRQ_RemoveUserGroup implements HasKeys<IRQ_RemoveUserGroup> {
  @ApiProperty({ type: 'string', format: 'ObjectId', example: '6590423e085413f3d94d6adf' })
  @IsNotEmpty()
  @Transform(({ value }) => ObjectId.createFromHexString(value))
  userId: ObjectId;
}

export class DRQ_GroupHistory implements HasKeys<IR_GroupHistory> {
  @IsDate()
  @Type(() => Date)
  date: Date;
  @IsNumber()
  score: number;
  @IsArray()
  @IsNumber({}, { each: true })
  breakpoints: number[];
  @IsArray()
  @IsNumber({}, { each: true })
  faults: number[];
}

export class DRP_GroupHistory implements DB_GroupHistory {
  historyId: ObjectId;
  date: Date;
  score: number;
  breakpoints: number[];
  faults: number[];
}

export class DRP_GetGroup implements HasKeys<IRP_GetGroup> {
  @ApiProperty({ type: 'string', format: 'ObjectId', example: '6590423e085413f3d94d6adf' })
  @Transform(({ value }) => ObjectId.createFromHexString(value))
  _id: ObjectId;
  name: string;
  @Type(() => DR_GroupMember)
  members: DR_GroupMember[];
  @Type(() => DRQ_GroupChat)
  chat: DRQ_GroupChat[];
  @Type(() => DRQ_GroupHistory)
  history: DRQ_GroupHistory[];
  @Type(() => DRQ_GroupSchedule)
  schedules: DRQ_GroupSchedule[];
}

export class DRP_GroupBaseSchedule implements DB_GroupBaseSchedule {
  scheduleId: ObjectId;
  date: Date;
  comment: string;
  type: Schedule;
  repetitiveId?: ObjectId;
  reactions: DB_ScheduleReaction[];
}

export class DRP_GroupRepetitiveSchedule implements DB_GroupRepetitiveSchedule {
  scheduleId: ObjectId;
  date: Date;
  comment: string;
  type: Schedule;
  repetitiveId: ObjectId;
  reactions: DB_ScheduleReaction[];
  startDate: Date;
  endDate: Date;
  dayInterval: number;
}

export class DRP_CreateGroup implements HasKeys<IRP_ObjectId> {
  @ApiProperty({ type: 'string', format: 'ObjectId', example: '6590423e085413f3d94d6adf' })
  @Transform(({ value }) => ObjectId.createFromHexString(value))
  _id: ObjectId;
}

export class DR_GroupMember implements HasKeys<IR_GroupMember> {
  @ApiProperty({ type: 'string', format: 'ObjectId', example: '6590423e085413f3d94d6adf' })
  @Transform(({ value }) => ObjectId.createFromHexString(value))
  userId: ObjectId;
  memberName: string;
  role: Role;
}

export class DRQ_GroupChat implements HasKeys<IR_GroupChat> {
  @IsNotEmpty()
  @ApiProperty({ type: 'string', format: 'ObjectId', example: '6590423e085413f3d94d6adf' })
  @Transform(({ value }) => ObjectId.createFromHexString(value))
  userId: ObjectId;
  @IsNotEmpty()
  @IsString()
  message: string;
  @IsNotEmpty()
  @Type(() => Date)
  date: Date;
}

export class DRP_GroupChat implements DB_GroupChat {
  message: string;
  date: Date;
  userId: ObjectId;
}

export class DRQ_GroupRepetitiveSchedule implements HasKeys<IR_GroupRepetitiveSchedule> {
  @IsNotEmpty()
  @IsString()
  comment: string;
  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  date: Date;
  @IsNotEmpty()
  @Type(() => DRQ_ScheduleReaction)
  reactions: DRQ_ScheduleReaction[];
  @IsNotEmpty()
  @IsEnum(Schedule)
  type: Schedule;
  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  startDate: Date;
  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  @IsNotEmpty()
  endDate: Date;
  @IsNotEmpty()
  @IsNumber()
  dayInterval: number;
}

export class DRQ_GroupSchedule implements HasKeys<Omit<IR_GroupSchedule, 'reactions'>> {
  @IsString()
  comment: string;
  @IsNotEmpty()
  @Type(() => Date)
  date: Date;
  @IsOptional()
  @ApiProperty({ type: 'string', format: 'ObjectId', example: '6590423e085413f3d94d6adf' })
  @Transform(({ value }) => ObjectId.createFromHexString(value))
  repetitiveId?: ObjectId;
  @IsNotEmpty()
  @IsEnum(Schedule)
  type: Schedule;
}

export class DRQ_GroupScheduleUpdate implements Partial<DRQ_GroupSchedule> {
  @IsString()
  comment?: string;
  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  date?: Date;
  @IsNotEmpty()
  @IsEnum(Schedule)
  type?: Schedule;
  @IsOptional()
  @Type(() => DRQ_ScheduleReaction)
  reactions: DRQ_ScheduleReaction[];
}

export class DRQ_ScheduleReaction implements Omit<IR_ScheduleReaction, 'userId'> {
  @IsNotEmpty()
  @IsEnum(Reaction)
  reaction: Reaction;
  userId: any;
}
