import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnDestroy, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Position } from '@common/index';
import { NgIconComponent, provideIcons, provideNgIconsConfig } from '@ng-icons/core';
import { heroArrowPath } from '@ng-icons/heroicons/outline';
import { ObjectId } from 'bson';
import { initFlowbite } from 'flowbite';
import { DRP_GetGroup } from '../../../dtos/group.dto';
import { GroupService } from '../../../services/group.service';
import { NavigationService } from '../../../services/navigation.service';
import { StorageService } from '../../../services/storage.service';

@Component({
  selector: 'sub-page-dice',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NgIconComponent],
  providers: [provideIcons({ heroArrowPath }), provideNgIconsConfig({})],
  templateUrl: './dice-group.component.html',
})
export default class DicePage implements OnInit, OnDestroy {
  private _navService = inject(NavigationService);
  private _groupService = inject(GroupService);
  private _storageService = inject(StorageService);
  private _ref = inject(ChangeDetectorRef);

  public activeGroupId: ObjectId | null = null;
  public group: DRP_GetGroup | null = null;

  public openPositionsList: (keyof typeof Position)[] = Object.keys(Position) as (keyof typeof Position)[];
  public drawnPositionsList: typeof this.openPositionsList = [];
  public drawnPosition = '';

  public result: { userId: ObjectId; memberName: string; position: Position | null; positionKey: keyof typeof Position | '' }[] =
    [];

  public Position = Position;

  async ngOnInit() {
    initFlowbite();

    this._navService.setTopNavTitle(`back`);
    this._navService.setTopNavCallback('run');

    this.activeGroupId = new ObjectId(await this._storageService.getActiveGroup());
    this.group = await this._groupService.getGroup(this.activeGroupId.toString());

    this.group.members.forEach((member) => {
      this.result.push({
        userId: member.userId,
        memberName: member.memberName,
        position: null,
        positionKey: '',
      });
    });
  }

  setMemberPosition(userId: ObjectId, position: Position) {
    let member = this.result.find((r) => r.userId === userId);
    if (!member) return;
    member.position = position;
    member.positionKey = Object.keys(Position)[Object.values(Position).indexOf(position)] as keyof typeof Position;
  }

  ngOnDestroy() {
    this._navService.resetTopNavTitle();
    this._navService.resetTopNavCallback();
  }

  rollGroup() {
    this.reset();

    // get 9 random objects from result array but max. the length of the result array
    const members = Array.from(this.result);
    const randomMembers = members.sort(() => 0.5 - Math.random()).slice(0, Math.min(9, this.result.length));

    randomMembers.forEach((member) => {
      const randomIndex = Math.floor(Math.random() * this.openPositionsList.length);
      const drawnPosition = this.openPositionsList.splice(randomIndex, 1)[0];
      this.drawnPositionsList.push(drawnPosition);

      this.setMemberPosition(member.userId, Position[drawnPosition as keyof typeof Position]);
    });
  }

  reset() {
    this.result.forEach((member) => {
      member.position = null;
      member.positionKey = '';
    });
    this.openPositionsList = Object.keys(Position) as (keyof typeof Position)[];
    this.drawnPositionsList = [];
    this.drawnPosition = '';
  }

  getPositionKey(position: Position) {
    return Object.keys(Position)[Object.values(Position).indexOf(position)] as keyof typeof Position;
  }

  getOptions() {
    return [null, ...(Object.keys(Position) as (keyof typeof Position)[])];
  }

  selectionchange(event: any, userId: ObjectId) {
    const posKey = event.target.value as keyof typeof Position | '';

    const member = this.result.find((r) => r.userId === userId);
    if (!member) return;

    if (posKey === '' && member.positionKey !== '') {
      this.drawnPositionsList.splice(this.drawnPositionsList.indexOf(member.positionKey), 1);
      this.openPositionsList.push(member.positionKey);

      member.position = null;
      member.positionKey = '';
    } else if (posKey === '' && member.positionKey === '') {
      return;
    } else if (posKey !== '' && member.positionKey === '') {
      this.openPositionsList.splice(this.openPositionsList.indexOf(posKey), 1);
      this.drawnPositionsList.push(posKey);

      this.setMemberPosition(userId, Position[posKey]);
    } else if (posKey !== '' && member.positionKey !== '') {
      this.drawnPositionsList.splice(this.drawnPositionsList.indexOf(member.positionKey), 1);
      this.openPositionsList.push(member.positionKey);

      this.openPositionsList.splice(this.openPositionsList.indexOf(posKey), 1);
      this.drawnPositionsList.push(posKey);

      this.setMemberPosition(userId, Position[posKey]);
    }

    this._ref.detectChanges();
  }
}
