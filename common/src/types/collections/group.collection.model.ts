import { ObjectId } from 'bson';
import { Reaction, Role, Schedule } from '../..';

export interface DB_Group {
  _id: ObjectId;
  name: string;
  members: DB_GroupMember[];
  chat: DB_GroupChat[];
  history: DB_GroupHistory[];
  schedules: DB_GroupSchedule[];
}

export interface DB_GroupHistory {
  historyId: ObjectId;
  date: Date;
  score: number;
  breakpoints: number[];
  faults: number[];
}

export interface DB_GroupBaseSchedule {
  scheduleId: ObjectId;
  date: Date;
  comment: string;
  type: Schedule;
  repetitiveId?: ObjectId;
  reactions: DB_ScheduleReaction[];
}

export interface DB_ScheduleReaction {
  userId: ObjectId;
  reaction: Reaction;
}

export interface DB_GroupChat {
  message: string;
  date: Date;
  userId: ObjectId;
}

export interface DB_GroupRepetitiveSchedule extends DB_GroupBaseSchedule {
  repetitiveId: ObjectId;
  startDate: Date;
  endDate: Date;
  dayInterval: number;
}

export type DB_GroupSchedule = DB_GroupBaseSchedule | DB_GroupRepetitiveSchedule;

export interface DB_GroupMember {
  userId: ObjectId;
  memberName: string;
  role: Role;
}
