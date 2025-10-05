import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { IR_GroupChatWithName, Reaction } from '@common/index';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { heroCalendarDays, heroChevronRight, heroPlus, heroUserCircle } from '@ng-icons/heroicons/outline';
import { heroHandThumbDownSolid, heroHandThumbUpSolid, heroQuestionMarkCircleSolid } from '@ng-icons/heroicons/solid';
import { ObjectId } from 'bson';
import { initFlowbite } from 'flowbite';
import Swal from 'sweetalert2';
import GroupTopNavComponent from '../../../components/layout/group-top-navbar/group-top-nav.component';
import { DRP_GetGroup, DR_GroupMember } from '../../../dtos/group.dto';
import { AuthService } from '../../../services/authentication.service';
import { GroupService } from '../../../services/group.service';
import { StorageService } from '../../../services/storage.service';

@Component({
  selector: 'sub-page-overview',
  standalone: true,
  imports: [NgIconComponent, GroupTopNavComponent],
  providers: [
    provideIcons({
      heroChevronRight,
      heroCalendarDays,
      heroPlus,
      heroHandThumbUpSolid,
      heroHandThumbDownSolid,
      heroQuestionMarkCircleSolid,
      heroUserCircle,
    }),
  ],
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
})
export default class OverviewComponent implements OnInit {
  private readonly _groupService = inject(GroupService);
  private readonly _storage = inject(StorageService);
  public readonly _authService = inject(AuthService);
  public readonly router = inject(Router);

  public group: DRP_GetGroup;
  public userMember: DR_GroupMember | undefined;
  public isAdministrator = false;
  public schedules: any[] = [];
  public reactionEnum = Reaction;
  public schedulesFormatted: any[] = [];
  private activeGroup: ObjectId;

  public groupChat: IR_GroupChatWithName[];

  async ngOnInit() {
    initFlowbite();
    this.schedules = [];
    this.schedulesFormatted = [];
    this.groupChat = [];

    this.activeGroup = ObjectId.createFromHexString(await this._storage.getActiveGroup());
    this.group = await this._groupService.getGroup(this.activeGroup.toString());

    const userId = ObjectId.createFromHexString(await this._storage.getUserId());

    this.userMember = this.group.members.find((m) => m.userId.equals(userId));

    this.schedules = await this._groupService.getGroupSchedule(
      ObjectId.createFromHexString(await this._storage.getActiveGroup()),
    );

    this.isAdministrator = await this._authService.isAdmin();

    const germanDayNames = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];

    const currentDate = new Date();
    const upcomingSchedules = this.schedules
      .map((schedule) => ({
        ...schedule,
        formattedDate: new Date(schedule.date),
      }))
      .filter((schedule) => schedule.formattedDate > currentDate)
      .sort((a, b) => a.formattedDate.getTime() - b.formattedDate.getTime())
      .slice(0, 2);

    await Promise.all(
      upcomingSchedules.map(async (schedule) => {
        const formattedDate = schedule.formattedDate;

        const day = formattedDate.getDate();
        const month = formattedDate.getMonth() + 1;
        const dayName = germanDayNames[formattedDate.getDay()];

        const reaction = schedule.reactions.find((reaction: any) => reaction.userId.equals(this.userMember?.userId))?.reaction;

        this.schedulesFormatted.push({
          _id: schedule.scheduleId,
          title: schedule.type,
          comment: schedule.comment,
          day: dayName,
          date: `${day < 10 ? '0' : ''}${day}.${month < 10 ? '0' : ''}${month}`,
          time: `${formattedDate.getHours().toString().padStart(2, '0')}:${formattedDate
            .getMinutes()
            .toString()
            .padStart(2, '0')}`,
          reaction: reaction,
        });
      }),
    );

    this.schedulesFormatted.sort((a, b) => {
      const dateA = new Date(`${a.date} ${a.time}`);
      const dateB = new Date(`${b.date} ${b.time}`);

      return dateA.getTime() - dateB.getTime();
    });

    this.groupChat = await this._groupService.getMessages(this.activeGroup);
    this.groupChat.forEach(async (message) => {
      const name = this.group.members.find((m) => m.userId.equals(message.userId))?.memberName;
      message.userName = name ? name : 'NaN';

      const date = new Date(message.date);
      const formattedDate = `${date.getDate()}.${(date.getMonth() + 1).toString().padStart(2, '0')}.${date
        .getFullYear()
        .toString()
        .slice(2)} - ${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`;
      message.date = formattedDate;
    });
  }

  public async reactToSchedule(scheduleId: string, reactionP: Reaction, titleString: string, iconString: string) {
    Swal.fire({
      title: titleString,
      icon: iconString as any,
      focusConfirm: false,
      confirmButtonColor: '#CB0D33',
      showCloseButton: true,
    }).then(async (result) => {
      if (result.isConfirmed) {
        await this._groupService
          .reactToSchedule(
            ObjectId.createFromHexString(await this._storage.getActiveGroup()),
            ObjectId.createFromHexString(scheduleId),
            reactionP,
          )
          .then(async () => {
            await this.ngOnInit();
            Swal.fire({
              title: 'Erfolreich!',
              text: 'Deine Reaktion wurde gespeichert!',
              icon: 'success',
              confirmButtonColor: '#CB0D33',
            });
          });
      }
    });
  }

  viewSchedule(scheduleId: string) {
    this._storage.setActiveSchedule(scheduleId);
    this.router.navigate(['/group/schedules/view']);
  }
}
