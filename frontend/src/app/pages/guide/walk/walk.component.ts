import { CommonModule } from '@angular/common';
import { Component, Input, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Position } from '@common/index';
import { NgIconComponent, provideIcons, provideNgIconsConfig } from '@ng-icons/core';
import {
  heroArrowLeftSolid,
  heroArrowRightSolid,
  heroChevronLeftSolid,
  heroInformationCircleSolid,
} from '@ng-icons/heroicons/solid';
import { NavigationService } from '../../../services/navigation.service';
import GuidePage from '../guide.component';
import GuideAtrfComponent from './guides/atrf.component';
import GuideAtrmComponent from './guides/atrm.component';
import GuideBahnComponent from './guides/bahn.component';
import GuideBewerbComponent from './guides/bewerb.component';
import GuideGkdtComponent from './guides/gkdt.component';
import GuideGruppeComponent from './guides/gruppe.component';
import GuideMaComponent from './guides/ma.component';
import GuideMeComponent from './guides/me.component';
import GuideBaseComponent from './guides/shared-guide.component';
import GuideStrfComponent from './guides/strf.component';
import GuideStrmComponent from './guides/strm.component';
import GuideWtrfComponent from './guides/wtrf.component';
import GuideWtrmComponent from './guides/wtrm.component';

@Component({
  selector: 'sub-page-guide',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    GuideMeComponent,
    GuideMaComponent,
    GuideAtrfComponent,
    GuideAtrmComponent,
    GuideBahnComponent,
    GuideBaseComponent,
    GuideBewerbComponent,
    GuidePage,
    GuideGruppeComponent,
    GuideGkdtComponent,
    GuideStrfComponent,
    GuideStrmComponent,
    GuideWtrfComponent,
    GuideWtrmComponent,
    NgIconComponent,
    RouterLink,
    RouterLinkActive,
  ],
  providers: [
    provideIcons({ heroInformationCircleSolid, heroArrowLeftSolid, heroArrowRightSolid, heroChevronLeftSolid }),
    provideNgIconsConfig({
      size: '1.4em',
    }),
  ],
  templateUrl: './walk.component.html',
})
export default class WalkPage implements OnInit, OnDestroy {
  private _navService = inject(NavigationService);

  @Input('id') id: string = '';
  public section = 0;

  readonly Position = Position;

  public $showForwardButton = signal<boolean>(true);
  public $navColor = signal<string>('kmd');
  public $navTitleColor = signal<string>('white');

  ngOnInit() {
    this._navService.hideMainBottomNav();
    this._navService.hideMainTopNav();
  }

  ngOnDestroy() {
    this._navService.showMainBottomNav();
    this._navService.showMainTopNav();
  }

  moveForward(forward: boolean) {
    this.section += forward ? 1 : -1;
  }

  getPositionKey(position: Position): string {
    return Object.keys(Position)[Object.values(Position).indexOf(position)];
  }

  hideForwardButton(event: boolean) {
    this.$showForwardButton.set(!event);
  }

  setColor(event: string) {
    this.$navColor.set(event);

    console.debug(event);
    this.$navTitleColor.set(event === 'kmd' ? 'black' : 'white');
  }
}
