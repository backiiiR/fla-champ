// IRQ _ Interface Request
// IRP _ Interface Response

import { Reaction } from '../../enums/reaction.enum';
import { Role } from '../../enums/role.enum';
import { Schedule } from '../../enums/schedule.enum';

export interface IRQ_CreateGroup {
  name: string;
  memberName: string;
}

export interface IRQ_UpdateGroup {
  name: string;
}

export interface IRQ_AddUserGroup {
  userId: string;
  role: Role;
  name: string;
}

export interface IRQ_UpdateUserGroup {
  role?: Role;
  name?: string;
}

export interface IRQ_RemoveUserGroup {
  userId: string;
}

export interface IRP_GetGroup {
  _id: string;
  name: string;
  members: IR_GroupMember[];
  chat: IR_GroupChat[];
  history: IR_GroupHistory[];
  schedules: IR_GroupSchedule[];
}

export interface IR_GroupHistory {
  date: string;
  score: number;
  breakpoints: number[];
  faults: number[];
}

export interface IR_GroupSchedule {
  date: string;
  comment: string;
  type: Schedule;
  reactions: IR_ScheduleReaction[];
}

export interface IRQ_UpdateGroupSchedule {
  date: string;
  comment: string;
  type: Schedule;
  reactions: IR_ScheduleReaction[];
}

export interface IR_ScheduleReaction {
  userId: string;
  reaction: Reaction;
}

export interface IR_GroupChat {
  message: string;
  date: string;
  userId: string;
}

export interface IR_GroupChatWithName extends IR_GroupChat {
  message: string;
  date: string;
  userId: string;
  userName?: string;
}

export interface IR_GroupRepetitiveSchedule extends IR_GroupSchedule {
  startDate: Date;
  endDate: Date;
  dayInterval: number;
}

export interface IR_GroupMember {
  userId: string;
  memberName: string;
  role: Role;
}
