import { Component, OnInit, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { Reaction } from '@common/index';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { heroChevronRight, heroPlusCircle } from '@ng-icons/heroicons/outline';
import { heroHandThumbDownSolid, heroHandThumbUpSolid, heroQuestionMarkCircleSolid } from '@ng-icons/heroicons/solid';
import { ObjectId } from 'bson';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import GroupTopNavComponent from '../../../components/layout/group-top-navbar/group-top-nav.component';
import { DRP_GetGroup, DR_GroupMember } from '../../../dtos/group.dto';
import { AuthService } from '../../../services/authentication.service';
import { GroupService } from '../../../services/group.service';
import { StorageService } from '../../../services/storage.service';

@Component({
  selector: 'sub-page-schedules',
  standalone: true,
  providers: [
    provideIcons({
      heroChevronRight,
      heroHandThumbUpSolid,
      heroHandThumbDownSolid,
      heroQuestionMarkCircleSolid,
      heroPlusCircle,
    }),
  ],
  templateUrl: './schedules.component.html',
  styleUrl: './schedules.component.scss',
  imports: [NgIconComponent, RouterOutlet, RouterLink, GroupTopNavComponent],
})
export default class SchedulesComponent implements OnInit {
  private readonly _groupService = inject(GroupService);
  private readonly _storage = inject(StorageService);
  public readonly _authService = inject(AuthService);
  private readonly router = inject(Router);

  public group: DRP_GetGroup;
  public userMember: DR_GroupMember | undefined;
  public isAdministrator = false;
  public schedules: any[] = [];
  public reactionEnum = Reaction;
  public schedulesFormatted: any[] = [];
  private activeGroup: ObjectId;

  async ngOnInit() {
    this.schedules = [];
    this.schedulesFormatted = [];

    this.activeGroup = ObjectId.createFromHexString(await this._storage.getActiveGroup());
    this.schedules = await this._groupService.getGroupSchedule(new ObjectId(await this._storage.getActiveGroup()));
    this.isAdministrator = await this._authService.isAdmin();
    this.group = await this._groupService.getGroup(this.activeGroup.toString());
    const userId = ObjectId.createFromHexString(await this._storage.getUserId());

    this.userMember = this.group.members.find((m) => m.userId.equals(userId));

    const germanDayNames = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];

    await this.schedules.forEach((schedule) => {
      const formattedDate = new Date(schedule.date);

      if (formattedDate > new Date()) {
        const day = formattedDate.getDate();
        const month = formattedDate.getMonth() + 1;
        const dayName = germanDayNames[formattedDate.getDay()];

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
          reaction: schedule.reactions.find((reaction: any) => reaction.userId.equals(this.userMember?.userId))?.reaction,
        });
      }
    });

    this.schedulesFormatted.sort((a, b) => {
      const dateA = new Date(`${a.date} ${a.time}`);
      const dateB = new Date(`${b.date} ${b.time}`);

      return dateA.getTime() - dateB.getTime();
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
          .reactToSchedule(new ObjectId(await this._storage.getActiveGroup()), new ObjectId(scheduleId), reactionP)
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
