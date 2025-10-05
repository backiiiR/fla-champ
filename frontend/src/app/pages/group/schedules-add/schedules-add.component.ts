import { Component, OnInit, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Schedule } from '@common/index';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { heroChevronRight, heroFire, heroTicket, heroTrophy } from '@ng-icons/heroicons/outline';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { ObjectId } from 'bson';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { GroupService } from '../../../services/group.service';
import { NavigationService } from '../../../services/navigation.service';
import { StorageService } from '../../../services/storage.service';
import GroupTopNavComponent from '../../../components/layout/group-top-navbar/group-top-nav.component';

@Component({
  selector: 'app-schedules-add',
  standalone: true,
  imports: [NgIconComponent, RouterLink, RouterOutlet, SweetAlert2Module, GroupTopNavComponent],
  providers: [provideIcons({ heroTrophy, heroFire, heroTicket, heroChevronRight })],
  templateUrl: './schedules-add.component.html',
  styleUrl: './schedules-add.component.scss',
})
export default class SchedulesAddComponent implements OnInit {
  public schedule = Schedule;
  private readonly _groupService = inject(GroupService);
  private readonly _storageService = inject(StorageService);

  ngOnInit(): void {}

  public async createSchedule(modalTitle: string, scheduleType: Schedule) {
    const { value: formValues } = await Swal.fire({
      title: modalTitle,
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
      .createGroupSchedule(new ObjectId(await this._storageService.getActiveGroup()), {
        date: formValues.date,
        type: scheduleType,
        comment: formValues.infoText,
        reactions: [],
      })
      .then(() => {
        Swal.fire({
          title: 'Erfolreich!',
          text: 'Dein Termin wurde erstellt!',
          icon: 'success',
          confirmButtonColor: '#CB0D33',
        });
      });
  }
}
