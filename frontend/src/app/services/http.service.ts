import { Injectable, inject } from '@angular/core';
import { CapacitorHttp, HttpOptions, HttpResponse } from '@capacitor/core';
import { CapacitorHttpPlugin } from '@capacitor/core/types/core-plugins.js';
import { HasKeys } from '@common/index.js';
import { CONFIG } from '../../environments/environment.js';
import { StorageService } from './storage.service.js';

@Injectable({
  providedIn: 'root',
})
export class HttpService implements HasKeys<CapacitorHttpPlugin> {
  private readonly _storage = inject(StorageService);
  private readonly _urlRegex = new RegExp('^(http|https)://', 'i');

  private async _interceptor(options: HttpOptions) {
    // If url does not start with http/https add server_url
    if (!this._urlRegex.test(options.url)) options.url = CONFIG.server_url + options.url;
    // Add content-tye and authorization header, can be overwritten by options
    options.headers = {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + (await this._storage.getAccessToken()),
      ...options.headers,
    };
  }

  async get(options: HttpOptions): Promise<HttpResponse> {
    await this._interceptor(options);
    return await CapacitorHttp.get(options);
  }
  async post(options: HttpOptions): Promise<HttpResponse> {
    await this._interceptor(options);
    return await CapacitorHttp.post(options);
  }
  async put(options: HttpOptions): Promise<HttpResponse> {
    await this._interceptor(options);
    return await CapacitorHttp.put(options);
  }
  async patch(options: HttpOptions): Promise<HttpResponse> {
    await this._interceptor(options);
    return await CapacitorHttp.patch(options);
  }
  async delete(options: HttpOptions): Promise<HttpResponse> {
    await this._interceptor(options);
    return await CapacitorHttp.delete(options);
  }
  async request(options: HttpOptions): Promise<HttpResponse> {
    await this._interceptor(options);
    return await CapacitorHttp.request(options);
  }
}
