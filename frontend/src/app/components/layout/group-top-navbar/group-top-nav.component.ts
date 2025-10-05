import { CommonModule } from '@angular/common';
import { Component, Input, OnDestroy, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from '@angular/router';
import { NgIconComponent, provideIcons, provideNgIconsConfig } from '@ng-icons/core';
import {
  heroArrowsRightLeft,
  heroBars3BottomLeft,
  heroCalendarDays,
  heroChatBubbleLeftRight,
  heroCog8Tooth,
  heroSquares2x2,
  heroUserCircle,
  heroUserGroup,
} from '@ng-icons/heroicons/outline';
import { ObjectId } from 'bson';
import { initFlowbite } from 'flowbite';
import { GroupService } from '../../../services/group.service';
import { NavigationService } from '../../../services/navigation.service';
import { StorageService } from '../../../services/storage.service';

@Component({
  selector: 'group-top-nav',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, NgIconComponent],
  providers: [
    provideIcons({
      heroUserCircle,
      heroBars3BottomLeft,
      heroUserGroup,
      heroSquares2x2,
      heroChatBubbleLeftRight,
      heroCog8Tooth,
      heroCalendarDays,
      heroArrowsRightLeft,
    }),
    provideNgIconsConfig({}),
  ],
  templateUrl: './group-top-nav.component.html',
})
export default class GroupTopNavComponent implements OnInit, OnDestroy {
  private _router = inject(Router);
  private _route = inject(ActivatedRoute);
  private _groupService = inject(GroupService);
  private _navService = inject(NavigationService);
  private _storageService = inject(StorageService);

  private activeGroup: string;
  public groupName: string;

  @Input() public title: string = '';

  async ngOnInit(): Promise<void> {
    initFlowbite();
    this._navService.hideMainTopNav();

    this.activeGroup = await this._storageService.getActiveGroup();
    this.groupName = await this._groupService.getGroupName(ObjectId.createFromHexString(this.activeGroup));
  }

  ngOnDestroy() {
    this._navService.showMainTopNav();

    const body = document.getElementById('appbody');
    (body as HTMLElement).classList.remove('overflow-hidden');
  }

  goTo(route: string) {
    this._router.navigate([route], { relativeTo: this._route });
  }
}
