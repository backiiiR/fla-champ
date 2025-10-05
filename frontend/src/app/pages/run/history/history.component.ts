import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { getFaultPenalty, getFaultText } from '@common/index';
import { NgIconComponent, provideIcons, provideNgIconsConfig } from '@ng-icons/core';
import { heroChevronDownSolid, heroChevronUpSolid } from '@ng-icons/heroicons/solid';
import { ObjectId } from 'bson';
import { initFlowbite } from 'flowbite';
import { DR_GroupHistory } from '../../../dtos/group.dto';
import { AuthService } from '../../../services/authentication.service';
import { GroupService } from '../../../services/group.service';
import { NavigationService } from '../../../services/navigation.service';
import { StorageService } from '../../../services/storage.service';

@Component({
  selector: 'sub-page-history',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NgIconComponent],
  providers: [provideIcons({ heroChevronDownSolid, heroChevronUpSolid }), provideNgIconsConfig({})],
  templateUrl: './history.component.html',
})
export default class HistoryPage implements OnInit, OnDestroy {
  private readonly _storageService = inject(StorageService);
  private readonly _navService = inject(NavigationService);
  private readonly _authService = inject(AuthService);
  private readonly _groupService = inject(GroupService);

  public history: { name: string; groupId: ObjectId; history: DR_GroupHistory[] }[] = [];

  async ngOnInit() {
    initFlowbite();
    this._navService.setTopNavTitle(`back`);
    this._navService.setTopNavCallback('run');
    await this.reloadHistory();
  }

  ngOnDestroy() {
    this._navService.resetTopNavTitle();
    this._navService.resetTopNavCallback();
  }

  public async reloadHistory() {
    const localHistory = await this._storageService.getHistory();

    this.history = [
      {
        name: 'NaN (Lokal)',
        groupId: new ObjectId(),
        history: localHistory ? localHistory : [],
      },
    ];

    if (await this._authService.isLoggedIn()) {
      const info = await this._authService.getUserInfo();

      for await (const groupId of info?.groupIds ? info.groupIds : []) {
        this.history.push({
          name: await this._groupService.getGroupName(groupId),
          groupId: groupId,
          history: await this._groupService.getGroupHistory(groupId.toString()),
        });
      }
    }

    // Sort by date descending
    this.history.forEach((group) => {
      group.history.sort((a, b) => b.date.getTime() - a.date.getTime());
    });
  }

  getFaultPenalty(num: number) {
    return getFaultPenalty(num);
  }

  getFaultText(num: number) {
    return getFaultText(num);
  }

  getFaultSum(faults: number[]) {
    return faults.reduce((a, b) => a + this.getFaultPenalty(b), 0);
  }

  getSsFromMs(ms: number) {
    return (ms - this.getMsWithoutSs(ms)) / 1000;
  }

  getMsWithoutSs(ms: number) {
    return ms % 1000;
  }
}
