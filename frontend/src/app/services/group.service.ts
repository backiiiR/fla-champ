import { Injectable, inject } from '@angular/core';
import {
  IRP_GetGroup,
  IRP_UserRegister,
  IRQ_JoinGroup,
  IRQ_UpdateGroupSchedule,
  IRQ_UpdateUserGroup,
  IR_GroupChat,
  IR_GroupHistory,
  IR_GroupSchedule,
  Reaction,
  Role,
} from '@common/index.js';
import { ObjectId } from 'bson';
import { plainToInstance } from 'class-transformer';
import { CONFIG } from '../../environments/environment.js';
import {
  DRP_CreateGroup,
  DRP_GetGroup,
  DRQ_CreateGroup,
  DRQ_UpdateGroup,
  DR_GroupHistory,
  DR_GroupSchedule,
} from '../dtos/group.dto.js';
import { HttpService } from './http.service.js';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root',
})
export class GroupService {
  private readonly _storage = inject(StorageService);
  private readonly _http = inject(HttpService);

  async hasActiveGroup(): Promise<boolean> {
    if (await this._storage.getActiveGroup()) return true;
    else return false;
  }

  async hasActiveSchedule(): Promise<boolean> {
    if (await this._storage.getActiveSchedule()) return true;
    else return false;
  }

  async createGroup(name: string, memberName: string): Promise<DRP_CreateGroup> {
    const res = await this._http.post({
      url: `group`,
      data: { name, memberName } as DRQ_CreateGroup,
    });
    return plainToInstance(DRP_CreateGroup, res.data as DRP_CreateGroup);
  }

  async getGroup(_id: string): Promise<DRP_GetGroup> {
    const res = await this._http.get({ url: `group/${_id}` });
    return plainToInstance(DRP_GetGroup, res.data as IRP_GetGroup);
  }

  async getGroupHistory(_id: string): Promise<DR_GroupHistory[]> {
    const res = await this._http.get({ url: `group/${_id}/history` });
    return plainToInstance(DR_GroupHistory, res.data as IR_GroupHistory[]);
  }

  async postGroupHistory(_id: ObjectId, history: IR_GroupHistory): Promise<void> {
    await this._http.post({
      url: CONFIG.server_url + `group/${_id.toString()}/history`,
      data: history,
    });
  }

  async getGroupName(groupId: ObjectId): Promise<string> {
    const res = (
      await this._http.get({
        url: `group/${groupId}/name`,
      })
    )?.data?.name;

    return res ? res : 'NaN';
  }
  async removeMember(groupId: ObjectId, memberId: ObjectId): Promise<void> {
    await this._http.delete({ url: `group/${groupId.toString()}/user/${memberId.toString()}` });
  }

  async updateMember(groupId: ObjectId, memberId: ObjectId, patch: { name?: string; role?: Role }): Promise<void> {
    await this._http.patch({
      url: `group/${groupId.toString()}/user/${memberId.toString()}`,
      data: { ...(patch.name && { name: patch.name }), ...(patch.role && { role: patch.role }) } as IRQ_UpdateUserGroup,
    });
  }

  async sendMessage(groupId: ObjectId, message: string, userId: ObjectId, date: Date): Promise<void> {
    await this._http.post({
      url: `group/${groupId.toString()}/chat`,
      data: { message, userId: userId.toString(), date: date.toISOString() } as IR_GroupChat,
    });
  }

  async getMessages(groupId: ObjectId): Promise<IR_GroupChat[]> {
    const res = await this._http.get({ url: `group/${groupId.toString()}/chat` });
    return res.data as IR_GroupChat[];
  }

  async createGroupSchedule(groupId: ObjectId, schedule: IR_GroupSchedule): Promise<void> {
    await this._http.post({
      url: `group/${groupId.toString()}/schedule`,
      data: schedule,
    });
  }

  async getGroupSchedule(groupId: ObjectId): Promise<DR_GroupSchedule[]> {
    const res = await this._http.get({ url: `group/${groupId.toString()}/schedule` });

    return plainToInstance(DR_GroupSchedule, res.data as IR_GroupSchedule[]);
  }

  async reactToSchedule(groupId: ObjectId, scheduleId: ObjectId, reaction: Reaction): Promise<void> {
    await this._http.put({
      url: `group/${groupId.toString()}/schedule/${scheduleId.toString()}/reaction`,
      data: { reaction: reaction },
    });
  }

  async updateSchedule(groupId: ObjectId, scheduleId: ObjectId, schedule: IRQ_UpdateGroupSchedule): Promise<void> {
    await this._http.patch({
      url: `group/${groupId.toString()}/schedule/${scheduleId.toString()}`,
      data: schedule,
    });
  }

  async deleteSchedule(groupId: ObjectId, scheduleId: ObjectId): Promise<void> {
    await this._http.delete({
      url: `group/${groupId.toString()}/schedule/${scheduleId.toString()}?delRepetitive=false`,
    });
  }

  async getGroupToken(groupId: ObjectId): Promise<string> {
    const res = await this._http.get({ url: `group/${groupId.toString()}/token` });
    return (res.data as IRP_UserRegister)?.access_token;
  }

  async joingGroup(tokenObject: IRQ_JoinGroup): Promise<void> {
    await this._http.post({
      url: `group/token`,
      data: tokenObject,
    });
  }

  async deleteGroup(groupId: ObjectId): Promise<void> {
    await this._http.delete({ url: `group/${groupId.toString()}` });
  }

  async updateGroup(groupId: ObjectId, updateGroupObject: DRQ_UpdateGroup): Promise<void> {
    await this._http.patch({
      url: `group/${groupId.toString()}`,
      data: updateGroupObject,
    });
  }
}
