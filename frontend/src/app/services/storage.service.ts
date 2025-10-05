import { Injectable, inject } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { DR_GroupHistory } from '../dtos/group.dto';

@Injectable({
  providedIn: 'root',
})
export class StorageService {
  private readonly _storageService = inject(Storage);
  private _storage: Storage | null = null;

  async init() {
    this._storage = await this._storageService.create();
  }

  /**Set the value for the given key. */
  async _setValue(key: string, value: any) {
    if (this._storage === null) await this.init();
    await this._storage?.set(key, value);
  }

  /**Get the value for the given key. */
  async _getValue(key: string): Promise<any> {
    if (this._storage === null) await this.init();
    return await this._storage?.get(key);
  }

  /**Returns a promise that resolves with the keys in the store. */
  async _getKeys() {
    if (this._storage === null) await this.init();
    return await this._storage?.keys();
  }

  async _removeKey(key: string): Promise<any> {
    if (this._storage === null) await this.init();
    return await this._storage?.remove(key);
  }

  async setAccessToken(value: string) {
    await this._setValue('access_token', value);
  }
  async getAccessToken(): Promise<string> {
    return await this._getValue('access_token');
  }

  async setActiveGroup(value: string) {
    await this._setValue('active_group', value);
  }

  async getActiveGroup(): Promise<string> {
    return await this._getValue('active_group');
  }

  async setRole(value: string) {
    await this._setValue('role', value);
  }
  async getRole(): Promise<string> {
    return await this._getValue('role');
  }

  async setActiveSchedule(value: string) {
    await this._setValue('active_schedule', value);
  }
  async getActiveSchedule(): Promise<string> {
    return await this._getValue('active_schedule');
  }

  async logout() {
    if (this._storage === null) await this.init();
    await this._storage?.clear();
  }

  async setUserId(value: string) {
    await this._setValue('userId', value);
  }
  async getUserId(): Promise<string> {
    return await this._getValue('userId');
  }

  async setHistory(value: DR_GroupHistory[]) {
    await this._setValue('fla_history', value);
  }
  async getHistory(): Promise<DR_GroupHistory[]> {
    return await this._getValue('fla_history');
  }
}
