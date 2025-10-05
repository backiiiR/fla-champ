import { Location } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Schedule } from '@common/index';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { heroPencil, heroTrash, heroUserCircle } from '@ng-icons/heroicons/outline';
import { ObjectId } from 'bson';
import Swal from 'sweetalert2';
import GroupTopNavComponent from '../../../components/layout/group-top-navbar/group-top-nav.component';
import { DRP_GetGroup, DR_GroupSchedule, DR_ScheduleReaction } from '../../../dtos/group.dto';
import { AuthService } from '../../../services/authentication.service';
import { GroupService } from '../../../services/group.service';
import { StorageService } from '../../../services/storage.service';

@Component({
  selector: 'sub-page-schedules-view',
  standalone: true,
  templateUrl: './schedules-view.component.html',
  styleUrl: './schedules-view.component.scss',
  imports: [NgIconComponent, GroupTopNavComponent],
  providers: [
    provideIcons({
      heroUserCircle,
      heroPencil,
      heroTrash,
    }),
  ],
})
export default class SchedulesViewComponent implements OnInit {
  private readonly _groupService = inject(GroupService);
  private readonly _storageService = inject(StorageService);
  public readonly _authService = inject(AuthService);
  public readonly router = inject(Router);
  private location = inject(Location);

  public schedules: any[] = [];

  public activeSchedule: DR_GroupSchedule | undefined;
  public reactions: DR_ScheduleReaction[];
  public date: string | undefined;
  public time: string | undefined;
  public group: DRP_GetGroup;
  public formattedReactions: any[] = [];
  public isAdministrator = false;

  async ngOnInit(): Promise<void> {
    this.schedules = [];
    this.formattedReactions = [];

    this.schedules = await this._groupService.getGroupSchedule(new ObjectId(await this._storageService.getActiveGroup()));
    this.group = await this._groupService.getGroup(await this._storageService.getActiveGroup());

    this.activeSchedule = this.schedules.find(
      async (schedule) => schedule.scheduleId === (await this._storageService.getActiveSchedule()),
    );

    this.reactions = this.activeSchedule?.reactions ? this.activeSchedule.reactions : [];

    const formattedDate = this.activeSchedule?.date ? new Date(this.activeSchedule.date) : null;
    const germanDayNames = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];

    const day = formattedDate?.getDate() !== undefined ? formattedDate?.getDate() : null;
    const month = formattedDate?.getMonth() !== undefined ? formattedDate?.getMonth() + 1 : null;
    const dayName = formattedDate ? germanDayNames[formattedDate.getDay()] : null;

    this.date = `${day !== null && day < 10 ? '0' : ''}${day}.${month !== null && month < 10 ? '0' : ''}${month}`;
    this.time = formattedDate
      ? `${formattedDate.getHours().toString().padStart(2, '0')}:${formattedDate.getMinutes().toString().padStart(2, '0')}`
      : '';

    this.reactions.forEach(async (reaction) => {
      const name = this.group.members.find((m) => m.userId.equals(reaction.userId))?.memberName;
      this.formattedReactions.push({
        name: name ? name : 'NaN',
        reaction: reaction.reaction,
      });
    });

    this.isAdministrator = await this._authService.isAdmin();
  }

  ngOnDestroy(): void {
    this._storageService._removeKey('active_schedule');
  }

  navigateToSchedules(): void {
    this.ngOnDestroy();
    this.location.back();
  }

  async updateSchedule(): Promise<void> {
    const { value: formValues } = await Swal.fire({
      title: 'Termin bearbeiten',
      html: `
      <div>
      <div class="relative mx-auto max-w-xs mb-4">
      <input
        type="date"
        id="date"
        class="block px-2.5 pb-2.5 pt-4 w-full text-center text-base text-gray-900 bg-transparent rounded-lg border-1 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
        placeholder=" "
      />
      <label
        for="date"
        class="absolute text-base text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-4 top-2 left-1/2 z-10 origin-[0] bg-white dark:bg-gray-900 px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:text-sm peer-focus:-translate-y-1/2 -translate-x-1/2 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
        >Datum</label
      >
    </div>

    <div class="relative mx-auto max-w-xs mb-4">
    <input
      type="time"
      id="time"
      class="block px-2.5 pb-2.5 pt-4 w-full text-center text-base text-gray-900 bg-transparent rounded-lg border-1 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
      placeholder=" "
    />
    <label
      for="time"
      class="absolute text-base text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-4 top-2 left-1/2 z-10 origin-[0] bg-white dark:bg-gray-900 px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:text-sm peer-focus:-translate-y-1/2 -translate-x-1/2 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
      >Zeit</label
    >
  </div>

    <div class="relative mx-auto max-w-xs mb-4">
    <input
      type="text"
      id="info"
      class="block px-2.5 pb-2.5 pt-4 w-full text-center text-base text-gray-900 bg-transparent rounded-lg border-1 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
      placeholder=" "
    />
    <label
      for="info"
      class="absolute text-base text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-4 top-2 left-1/2 z-10 origin-[0] bg-white dark:bg-gray-900 px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:text-sm peer-focus:-translate-y-1/2 -translate-x-1/2 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
      >Zusatzinfos</label
    >
  </div>
  </div>
    `,
      focusConfirm: false,
      confirmButtonColor: '#CB0D33',
      showCloseButton: true,
      didOpen: () => {
        const dateInput = document.getElementById('date') as HTMLInputElement;
        const timeInput = document.getElementById('time') as HTMLInputElement;
        const infoInput = document.getElementById('info') as HTMLInputElement;
        const rawDate = this.activeSchedule?.date;
        const formattedDate = rawDate
          ? `${rawDate.getFullYear()}-${('0' + (rawDate.getMonth() + 1)).slice(-2)}-${('0' + rawDate.getDate()).slice(-2)}`
          : '';

        dateInput.value = formattedDate ?? '';
        timeInput.value = this.activeSchedule?.date.toTimeString().slice(0, 5) ?? '';
        infoInput.value = this.activeSchedule?.comment ?? '';
      },
      preConfirm: () => {
        const dateInput = document.getElementById('date') as HTMLInputElement;
        const timeInput = document.getElementById('time') as HTMLInputElement;
        const infoInput = document.getElementById('info') as HTMLInputElement;
        const dateText = dateInput ? dateInput.value : '';
        const timeText = timeInput ? timeInput.value : '';
        const infoText = infoInput ? infoInput.value : '';

        if (dateText === '') {
          Swal.showValidationMessage('Bitte wähle ein Datum aus');
        }

        if (timeText === '') {
          Swal.showValidationMessage('Bitte wähle eine Zeit aus');
        }

        const combinedDateTimeString = `${dateText}T${timeText}:00`;
        const dateTime = new Date(combinedDateTimeString);
        const today = new Date();

        if (dateTime < today) {
          Swal.showValidationMessage('Das Datum muss in der Zukunft liegen');
        }

        return {
          date: combinedDateTimeString,
          infoText: infoText,
        };
      },
    });

    if (!formValues.date) return;

    await this._groupService
      .updateSchedule(
        new ObjectId(await this._storageService.getActiveGroup()),
        new ObjectId(await this._storageService.getActiveSchedule()),
        {
          date: formValues.date,
          comment: formValues.infoText,
          type: this.activeSchedule?.type ?? Schedule.TRAINING,
          reactions:
            this.activeSchedule?.reactions.map((reaction) => ({ ...reaction, userId: reaction.userId.toString() })) ?? [],
        },
      )
      .then(() => {
        Swal.fire({
          title: 'Erfolreich!',
          text: 'Dein Termin wurde aktualisiert!',
          icon: 'success',
          confirmButtonColor: '#CB0D33',
        }).then(() => {
          this.ngOnInit();
        });
      });
  }

  deleteSchedule(): void {
    Swal.fire({
      title: 'Termin löschen',
      text: 'Möchtest du diesen Termin wirklich löschen?',
      icon: 'warning',
      confirmButtonColor: '#CB0D33',
      showCloseButton: true,
      focusConfirm: false,
      showCancelButton: true,
      cancelButtonText: 'Nein',
      confirmButtonText: 'Ja',
      cancelButtonColor: '#CB0D33',
    }).then(async (result) => {
      if (result.isConfirmed) {
        await this._groupService.deleteSchedule(
          new ObjectId(await this._storageService.getActiveGroup()),
          new ObjectId(await this._storageService.getActiveSchedule()),
        );
        this.navigateToSchedules();
      }
    });
  }
}
