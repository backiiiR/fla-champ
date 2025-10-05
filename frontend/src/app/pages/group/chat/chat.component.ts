import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { IR_GroupChatWithName } from '@common/index';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { heroUserCircle } from '@ng-icons/heroicons/outline';
import { ObjectId } from 'bson';
import { interval } from 'rxjs';
import GroupTopNavComponent from '../../../components/layout/group-top-navbar/group-top-nav.component';
import { DRP_GetGroup } from '../../../dtos/group.dto';
import { GroupService } from '../../../services/group.service';
import { StorageService } from '../../../services/storage.service';

@Component({
  selector: 'sub-page-chat',
  standalone: true,
  imports: [NgIconComponent, GroupTopNavComponent, CommonModule],
  providers: [
    provideIcons({
      heroUserCircle,
    }),
  ],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss',
})
export default class ChatComponent implements OnInit, OnDestroy {
  private _groupService = inject(GroupService);
  private _storageService = inject(StorageService);

  private activeGroup: ObjectId;
  public userId: ObjectId;
  public groupChat: IR_GroupChatWithName[];
  public group: DRP_GetGroup;

  async ngOnInit() {
    this.activeGroup = ObjectId.createFromHexString(await this._storageService.getActiveGroup());
    this.userId = ObjectId.createFromHexString(await this._storageService.getUserId());

    this.groupChat = await this._groupService.getMessages(this.activeGroup);
    this.group = await this._groupService.getGroup(this.activeGroup.toString());
    // resolve member names
    this.groupChat.forEach(async (message) => {
      const name = this.group.members.find((m) => m.userId.equals(message.userId))?.memberName;
      message.userName = name ? name : 'NaN';
      message.date = new Intl.DateTimeFormat('de', {
        day: '2-digit',
        month: '2-digit',
        year: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      })
        .format(new Date(message.date))
        .replace(/\//g, '.')
        .replace(',', ' -');
    });

    interval(3000).subscribe(async () => {
      try {
        this.groupChat = await this._groupService.getMessages(this.activeGroup);

        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        if (this.groupChat.statusCode !== 401) {
          // resolve member names
          this.groupChat.forEach(async (message) => {
            const name = this.group.members.find((m) => m.userId.equals(message.userId))?.memberName;
            message.userName = name ? name : 'NaN';
          });
        }
      } catch {}
    });
  }

  ngOnDestroy() {}

  async sendMessage() {
    const message = (document.getElementById('chat') as HTMLInputElement)?.value;
    await this._groupService.sendMessage(this.activeGroup, message, this.userId, new Date()).then(() => {
      (document.getElementById('chat') as HTMLInputElement).value = '';
    });
  }
}
