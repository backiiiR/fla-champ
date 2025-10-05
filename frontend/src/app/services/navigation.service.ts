import { Injectable, Signal, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class NavigationService {
  private _$showMainBottomNavigation = signal<boolean>(true);
  private _$showMainTopNavigation = signal<boolean>(true);
  private _$navTitle = signal<string>('');
  private _$navCallback: Function | string = () => {};
  private _$topNavHeight = signal<string>('2.5rem');
  private _$bottomNavHeight = signal<string>('4rem');

  getTopNavHeight(): Signal<string> {
    return this._$topNavHeight.asReadonly();
  }

  setTopNavHeight(height: string) {
    this._$topNavHeight.set(height);
  }

  getBottomNavHeight(): Signal<string> {
    return this._$bottomNavHeight.asReadonly();
  }

  setBottomNavHeight(height: string) {
    this._$bottomNavHeight.set(height);
  }

  getShowMainBottomNavigation(): Signal<boolean> {
    return this._$showMainBottomNavigation.asReadonly();
  }

  hideMainBottomNav() {
    this.setBottomNavHeight('0');
    this._$showMainBottomNavigation.set(false);
  }

  showMainBottomNav() {
    this.setBottomNavHeight('4rem');
    this._$showMainBottomNavigation.set(true);
  }

  getShowMainTopNavigation(): Signal<boolean> {
    return this._$showMainTopNavigation.asReadonly();
  }

  hideMainTopNav() {
    this.setTopNavHeight('0');
    this._$showMainTopNavigation.set(false);
  }

  showMainTopNav() {
    this.setTopNavHeight('2.5rem');
    this._$showMainTopNavigation.set(true);
  }

  getTopNavTitle(): Signal<string> {
    return this._$navTitle.asReadonly();
  }

  setTopNavTitle(title: string) {
    this._$navTitle.set(title);
  }

  getCallback() {
    return this._$navCallback;
  }

  /**Set string as path for navigation or provide a Function. */
  setTopNavCallback(callback: Function | string) {
    this._$navCallback = callback;
  }

  resetTopNavCallback() {
    this._$navCallback = () => {};
  }

  resetTopNavTitle() {
    this._$navTitle.set('');
  }

  /**
   * With Observable
   * Usage ts  : public navTitle = this.globalService.getNavTitle().pipe(debounceTime(1));
   * Usage html: <p> {{ navTitle | async }} </p>
   */
  /*
    private navTitle$ = new BehaviorSubject<string>(CONFIG.app_title);

    getNavTitle$(): Observable<string> {
      return this.navTitle$.asObservable();
    }

    setNavTitle$(title: string) {
      this.navTitle$.next(title);
    }
  */
}
