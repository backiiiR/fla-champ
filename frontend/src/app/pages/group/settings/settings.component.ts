import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import {
  heroArrowRightStartOnRectangle,
  heroChevronRight,
  heroPencil,
  heroPower,
  heroTrash,
  heroUserCircle,
  heroUserGroup,
} from '@ng-icons/heroicons/outline';
import { ObjectId } from 'bson';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import GroupTopNavComponent from '../../../components/layout/group-top-navbar/group-top-nav.component';
import { DRP_UserInfo } from '../../../dtos/user.dto';
import { AuthService } from '../../../services/authentication.service';
import { GroupService } from '../../../services/group.service';
import { StorageService } from '../../../services/storage.service';

@Component({
  selector: 'sub-page-settings',
  standalone: true,
  providers: [
    provideIcons({
      heroUserCircle,
      heroUserGroup,
      heroPower,
      heroChevronRight,
      heroPencil,
      heroTrash,
      heroArrowRightStartOnRectangle,
    }),
  ],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss',
  imports: [NgIconComponent, GroupTopNavComponent],
})
export default class SettingsComponent implements OnInit {
  public hasActiveGroup: boolean = false;
  private readonly _groupService = inject(GroupService);
  private readonly _authService = inject(AuthService);
  private readonly _storageService = inject(StorageService);
  public readonly _router = inject(Router);
  public userInfo: DRP_UserInfo;
  public step: number = 0;
  public groupIds: ObjectId[] = [];
  public groupInfo: any[] = [];

  async ngOnInit(): Promise<void> {
    this.groupInfo = [];
    this.groupIds = [];
    this.hasActiveGroup = await this._groupService.hasActiveGroup();
    this.userInfo = await this._authService.getUserInfo();

    this.groupIds = this.userInfo.groupIds ?? [];

    this.groupIds.forEach(async (groupId) => {
      const getGroup = await this._groupService.getGroup(groupId.toHexString());
      this.groupInfo.push({
        _id: groupId,
        name: getGroup.name,
        role: getGroup.members.find((member) => member.userId.toHexString() == this.userInfo._id.toHexString())?.role,
        memberName: getGroup.members.find((member) => member.userId.toHexString() == this.userInfo._id.toHexString())?.memberName,
      });
    });
  }

  async updateUser() {
    const { value: formValues } = await Swal.fire({
      title: 'Benutzerdaten ändern',
      html: `
      <div>
      <div class="relative mx-auto max-w-xs mb-4">
      <input
        type="email"
        id="email"
        class="block px-2.5 pb-2.5 pt-4 w-full text-center text-base text-gray-900 bg-transparent rounded-lg border-1 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
        placeholder=" "
      />
      <label
        for="email"
        class="absolute text-base text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-4 top-2 left-1/2 z-10 origin-[0] bg-white dark:bg-gray-900 px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:text-sm peer-focus:-translate-y-1/2 -translate-x-1/2 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
        >E-Mail</label
      >
    </div>

    <div class="relative mx-auto max-w-xs mb-4">
    <input
      type="password"
      id="password"
      class="block px-2.5 pb-2.5 pt-4 w-full text-center text-base text-gray-900 bg-transparent rounded-lg border-1 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
      placeholder=" "
    />
    <label
      for="password"
      class="absolute text-base text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-4 top-2 left-1/2 z-10 origin-[0] bg-white dark:bg-gray-900 px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:text-sm peer-focus:-translate-y-1/2 -translate-x-1/2 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
      >Passwort</label
    >
  </div>
  </div>
    `,
      focusConfirm: false,
      confirmButtonColor: '#CB0D33',
      showCloseButton: true,
      didOpen: () => {
        const emailInput = document.getElementById('email') as HTMLInputElement;
        emailInput.value = this.userInfo.email ?? '';
      },
      preConfirm: () => {
        const emailInput = document.getElementById('email') as HTMLInputElement;
        const passwordInput = document.getElementById('password') as HTMLInputElement;
        const emailText = emailInput ? emailInput.value : '';
        const passwordText = passwordInput ? passwordInput.value : '';

        const emailRegex = /^\S+@\S+\.\S+$/;

        if (emailText === '' || !emailRegex.test(emailText)) {
          Swal.showValidationMessage('Bitte geben eine gültige E-Mail Adresse ein');
        }

        if (passwordText === '') {
          Swal.showValidationMessage('Bitte geben ein Passwort ein');
        }

        return {
          email: emailText,
          password: passwordText,
        };
      },
    });

    if (!formValues.email || !formValues.password) return;

    await this._authService.updateUser(formValues.email, formValues.password).then(() => {
      Swal.fire({
        title: 'Erfolreich!',
        text: 'Dein Benutzer wurde aktualisiert!',
        icon: 'success',
        confirmButtonColor: '#CB0D33',
      });
    });
  }

  async logout() {
    Swal.fire({
      title: 'Ausloggen',
      text: 'Möchtest du dich wirklich ausloggen?',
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
        await this._authService.logout();
      }
    });
  }

  reset() {
    this.step = 0;
  }

  step1() {
    this.step = 1;
  }

  async renameGroupModal(groupId: ObjectId, groupName: string) {
    const { value: formValues } = await Swal.fire({
      title: 'Gruppenname ändern',
      html: `
      <div>
      <div class="relative mx-auto max-w-xs mb-4">
      <input
        type="text"
        id="group-name"
        class="block px-2.5 pb-2.5 pt-4 w-full text-center text-base text-gray-900 bg-transparent rounded-lg border-1 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
        placeholder=" "
      />
      <label
        for="group-name"
        class="absolute text-base text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-4 top-2 left-1/2 z-10 origin-[0] bg-white dark:bg-gray-900 px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:text-sm peer-focus:-translate-y-1/2 -translate-x-1/2 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
        >Gruppenname</label
      >
    </div>
  </div>
    `,
      focusConfirm: false,
      confirmButtonColor: '#CB0D33',
      showCloseButton: true,
      didOpen: () => {
        const groupNameInput = document.getElementById('group-name') as HTMLInputElement;
        groupNameInput.value = groupName ?? '';
      },
      preConfirm: () => {
        const groupNameInput = document.getElementById('group-name') as HTMLInputElement;
        const groupNameText = groupNameInput ? groupNameInput.value : '';

        if (groupNameText === '') {
          Swal.showValidationMessage('Bitte geben einen Gruppennamen ein');
        }

        return {
          groupName: groupNameText,
        };
      },
    });

    if (!formValues.groupName) return;

    await this._groupService.updateGroup(groupId, { name: formValues.groupName }).then(() => {
      Swal.fire({
        title: 'Erfolreich!',
        text: 'Dein Gruppe wurde aktualisert!',
        icon: 'success',
        confirmButtonColor: '#CB0D33',
      }).then(() => {
        this.ngOnInit();
        this.step1();
      });
    });
  }

  deleteGroupModal(groupId: ObjectId) {
    Swal.fire({
      title: 'Gruppe löschen',
      text: 'Möchtest du diese Gruppe wirklich löschen?',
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
        if ((await this._storageService.getActiveGroup()) === groupId.toHexString()) {
          this._storageService._removeKey('active_group');
        }
        await this._groupService.deleteGroup(groupId).then(() => {
          this.ngOnInit();
          this.step1();
        });
      }
    });
  }

  leaveGroupModal(groupId: ObjectId) {
    Swal.fire({
      title: 'Gruppe verlassen',
      text: 'Möchtest du diese Gruppe wirklich verlassen?',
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
        if ((await this._storageService.getActiveGroup()) === groupId.toHexString()) {
          this._storageService._removeKey('active_group');
        }
        await this._groupService.removeMember(groupId, this.userInfo._id).then(() => {
          this.ngOnInit();
          this.step1();
        });
      }
    });
  }
}
