import { Component, OnInit, inject } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { heroChevronRight, heroCog6Tooth, heroEnvelopeOpen, heroPlusCircle } from '@ng-icons/heroicons/outline';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { ObjectId } from 'bson';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import GroupTopNavComponent from '../../../components/layout/group-top-navbar/group-top-nav.component';
import { AuthService } from '../../../services/authentication.service';
import { GroupService } from '../../../services/group.service';
import { NavigationService } from '../../../services/navigation.service';
import { StorageService } from '../../../services/storage.service';

@Component({
  selector: 'sub-page-select-group',
  standalone: true,
  providers: [provideIcons({ heroPlusCircle, heroChevronRight, heroEnvelopeOpen, heroCog6Tooth })],
  templateUrl: './select-group.component.html',
  styleUrl: './select-group.component.scss',
  imports: [NgIconComponent, SweetAlert2Module, GroupTopNavComponent],
})
export default class SelectGroupComponent implements OnInit {
  public groupIds: ObjectId[] = [];
  public groupInfo: any[] = [];
  public createGroupForm: FormGroup;
  public hasActiveGroup: boolean = false;

  private _navService = inject(NavigationService);
  private readonly _authService = inject(AuthService);
  private readonly _groupService = inject(GroupService);
  private readonly _storageService = inject(StorageService);
  public readonly _router = inject(Router);

  async ngOnInit(): Promise<void> {
    this._navService.hideMainTopNav();
    this.groupIds = [];
    this.groupInfo = [];

    const userInfo = await this._authService.getUserInfo();
    this.hasActiveGroup = await this._groupService.hasActiveGroup();
    this.groupIds = userInfo.groupIds ?? [];

    this.groupIds.forEach(async (groupId) => {
      const getGroup = await this._groupService.getGroup(groupId.toHexString());
      this.groupInfo.push({
        _id: groupId,
        name: getGroup.name,
        role: getGroup.members.find((member) => member.userId.toHexString() == userInfo._id.toHexString())?.role,
        memberName: getGroup.members.find((member) => member.userId.toHexString() == userInfo._id.toHexString())?.memberName,
      });
    });
  }

  ngOnDestroy() {
    this._navService.showMainTopNav();
  }

  public async activateGroup(id: ObjectId, role: string) {
    await this._storageService.setActiveGroup(id.toHexString());
    await this._storageService.setRole(role);
    await this._router.navigate(['/group/overview']);
  }

  public async createGroupModal() {
    const { value: formValues } = await Swal.fire({
      title: 'Gruppe erstellen',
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

    <div class="relative mx-auto max-w-xs mb-4">
    <input
      type="text"
      id="member-name"
      class="block px-2.5 pb-2.5 pt-4 w-full text-center text-base text-gray-900 bg-transparent rounded-lg border-1 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
      placeholder=" "
    />
    <label
      for="member-name"
      class="absolute text-base text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-4 top-2 left-1/2 z-10 origin-[0] bg-white dark:bg-gray-900 px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:text-sm peer-focus:-translate-y-1/2 -translate-x-1/2 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
      >Dein Name</label
    >
  </div>
  </div>
    `,
      focusConfirm: false,
      confirmButtonColor: '#CB0D33',
      showCloseButton: true,
      preConfirm: () => {
        const groupNameInput = document.getElementById('group-name') as HTMLInputElement;
        const memberNameInput = document.getElementById('member-name') as HTMLInputElement;
        const groupName = groupNameInput ? groupNameInput.value : '';
        const memberName = memberNameInput ? memberNameInput.value : '';

        if (groupName === '' || memberName === '') {
          Swal.showValidationMessage(`Beide Felder sind Pflichtfelder`);
        }

        return {
          name: groupName,
          memberName: memberName,
        };
      },
    });

    if (!formValues) return;

    await this._groupService.createGroup(formValues.name, formValues.memberName).then(async () => {
      await this.ngOnInit();
      Swal.fire({
        title: 'Erfolreich!',
        text: 'Deine Gruppe wurde erstellt!',
        icon: 'success',
        confirmButtonColor: '#CB0D33',
      });
    });
  }

  public async joinGroupModal() {
    const { value: formValues } = await Swal.fire({
      title: 'Gruppe beitreten',
      html: `
      <div>
      <div class="relative mx-auto max-w-xs mb-4">
      <input
        type="text"
        id="token"
        class="block px-2.5 pb-2.5 pt-4 w-full text-center text-base text-gray-900 bg-transparent rounded-lg border-1 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
        placeholder=" "
      />
      <label
        for="token"
        class="absolute text-base text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-4 top-2 left-1/2 z-10 origin-[0] bg-white dark:bg-gray-900 px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:text-sm peer-focus:-translate-y-1/2 -translate-x-1/2 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
        >Einladungstoken</label
      >
    </div>

    <div class="relative mx-auto max-w-xs mb-4">
    <input
      type="text"
      id="member-name"
      class="block px-2.5 pb-2.5 pt-4 w-full text-center text-base text-gray-900 bg-transparent rounded-lg border-1 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
      placeholder=" "
    />
    <label
      for="member-name"
      class="absolute text-base text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-4 top-2 left-1/2 z-10 origin-[0] bg-white dark:bg-gray-900 px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:text-sm peer-focus:-translate-y-1/2 -translate-x-1/2 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
      >Dein Name</label
    >
  </div>
  </div>
    `,
      focusConfirm: false,
      confirmButtonColor: '#CB0D33',
      showCloseButton: true,
      preConfirm: () => {
        const tokenInput = document.getElementById('token') as HTMLInputElement;
        const memberNameInput = document.getElementById('member-name') as HTMLInputElement;
        const tokenName = tokenInput ? tokenInput.value : '';
        const memberName = memberNameInput ? memberNameInput.value : '';

        if (tokenName === '' || memberName === '') {
          Swal.showValidationMessage(`Beide Felder sind Pflichtfelder`);
        }

        return {
          token: tokenName,
          memberName: memberName,
        };
      },
    });

    if (!formValues) return;

    await this._groupService.joingGroup({ access_token: formValues.token, memberName: formValues.memberName }).then(async () => {
      await this.ngOnInit();
      Swal.fire({
        title: 'Erfolreich!',
        text: 'Du bist der Gruppe beigetreten!',
        icon: 'success',
        confirmButtonColor: '#CB0D33',
      });
    });
  }
}
