import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { IRP_UserInfo, IRQ_RegisterUser, IRQ_UpdateUser, Role, jwtPayload } from '@common/index.js';
import { plainToInstance } from 'class-transformer';
import { jwtDecode } from 'jwt-decode';
import { DRP_UserInfo } from '../dtos/user.dto.js';
import { HttpService } from './http.service.js';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private _storage = inject(StorageService);
  private readonly _http = inject(HttpService);
  private readonly _router = inject(Router);

  async login(email: string, password: string) {
    const res = await this._http.post({
      url: 'user/login',
      data: { email, password } as IRQ_RegisterUser,
    });

    if (res.status !== 200) {
      throw new Error('Login fehlgeschlagen!');
    } else {
      await this._storage.setAccessToken(res.data?.access_token);

      const jwt = await this._storage.getAccessToken();
      const jwtPayload: jwtPayload = jwtDecode(jwt);

      await this._storage.setUserId(jwtPayload._id);
    }
  }

  async register(email: string, password: string) {
    const res = await this._http.post({
      url: 'user/register',
      data: { email, password } as IRQ_RegisterUser,
    });

    if (res.status !== 201) {
      throw new Error('Registrieren fehlgeschlagen!');
    } else {
      await this._storage.setAccessToken(res.data?.access_token);

      const jwt = await this._storage.getAccessToken();
      const jwtPayload: jwtPayload = jwtDecode(jwt);

      await this._storage.setUserId(jwtPayload._id);
    }
  }

  async updateUser(email: string, password: string) {
    const res = await this._http.patch({
      url: 'user',
      data: { email, password } as IRQ_UpdateUser,
    });

    if (res.status !== 200) {
      throw new Error('Aktualisieren fehlgeschlagen!');
    }
  }

  async logout() {
    await this._storage.logout();
    this._router.navigate(['group']);
  }

  async isLoggedIn(): Promise<boolean> {
    if (await this._storage.getAccessToken()) return true;
    else return false;
  }

  async isAdmin(): Promise<boolean> {
    if ((await this._storage.getRole()) === Role.ADMIN) return true;
    else return false;
  }

  async getUserInfo(): Promise<DRP_UserInfo> {
    const res = await this._http.get({
      url: 'user',
    });

    if (res.status !== 200) throw new Error('Es gibt keine User Informationen!');
    else return plainToInstance(DRP_UserInfo, res.data as IRP_UserInfo);
  }
}
