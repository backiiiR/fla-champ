import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Role } from '@common/index';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { heroPencil, heroTrash, heroUserCircle } from '@ng-icons/heroicons/outline';
import { ObjectId } from 'bson';
import Swal from 'sweetalert2';
import GroupTopNavComponent from '../../../components/layout/group-top-navbar/group-top-nav.component';
import { DRP_GetGroup, DR_GroupMember } from '../../../dtos/group.dto';
import { GroupService } from '../../../services/group.service';
import { StorageService } from '../../../services/storage.service';

@Component({
  selector: 'sub-page-members',
  standalone: true,
  imports: [NgIconComponent, GroupTopNavComponent, CommonModule],
  providers: [
    provideIcons({
      heroUserCircle,
      heroPencil,
      heroTrash,
    }),
  ],
  templateUrl: './members.component.html',
  styleUrl: './members.component.scss',
})
export default class MembersComponent implements OnInit, OnDestroy {
  private _groupService = inject(GroupService);
  private _storageService = inject(StorageService);

  private activeGroup: ObjectId;
  public group: DRP_GetGroup;
  public groupToken: string = '';
  public isAdmin: boolean = false;
  public userMember: DR_GroupMember;

  async ngOnInit() {
    this.userMember = {} as DR_GroupMember;
    this.activeGroup = ObjectId.createFromHexString(await this._storageService.getActiveGroup());
    this.group = await this._groupService.getGroup(this.activeGroup.toString());

    const userId = ObjectId.createFromHexString(await this._storageService.getUserId());

    this.userMember = this.group.members.find((m) => m.userId.equals(userId)) || ({} as DR_GroupMember);

    this.isAdmin = this.userMember?.role === Role.ADMIN ? (this.isAdmin = true) : (this.isAdmin = false);

    if (this.isAdmin) this.groupToken = await this.getGroupToken();
  }

  async getGroupToken() {
    return await this._groupService.getGroupToken(this.activeGroup);
  }

  ngOnDestroy() {}

  async removeMember(memberId: ObjectId) {
    Swal.fire({
      title: 'Benutzer löschen',
      text: 'Möchtest du diesen Benutzer wirklich löschen?',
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
        await this._groupService.removeMember(new ObjectId(this.activeGroup), memberId);

        this.group.members.splice(
          this.group.members.findIndex((m) => memberId.equals(m.userId)),
          1,
        );

        this.ngOnInit();
      }
    });
  }

  async updateMember(memberId: ObjectId) {
    const { value: formValues } = await Swal.fire({
      title: 'Benutzer bearbeiten',
      html: `
      <div>
      <div class="relative mx-auto max-w-xs mb-4">
      <input
        type="text"
        id="name"
        class="block px-2.5 pb-2.5 pt-4 w-full text-center text-base text-gray-900 bg-transparent rounded-lg border-1 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
        placeholder=" "
      />
      <label
        for="name"
        class="absolute text-base text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-4 top-2 left-1/2 z-10 origin-[0] bg-white dark:bg-gray-900 px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:text-sm peer-focus:-translate-y-1/2 -translate-x-1/2 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
        >Name</label
      >
    </div>
    </div>
    `,
      focusConfirm: false,
      confirmButtonColor: '#CB0D33',
      showCloseButton: true,
      didOpen: () => {
        const nameInput = document.getElementById('name') as HTMLInputElement;
        nameInput.value = this.group.members.find((m) => m.userId.equals(memberId))?.memberName ?? '';
      },
      preConfirm: () => {
        const nameInput = document.getElementById('name') as HTMLInputElement;
        const nameText = nameInput ? nameInput.value : '';

        if (nameText === '') {
          Swal.showValidationMessage('Bitte wähle einen Namen aus');
        }
        return {
          name: nameText,
        };
      },
    });

    if (!formValues.name) return;

    await this._groupService
      .updateMember(new ObjectId(this.activeGroup), memberId, {
        name: formValues.name,
      })
      .then(() => {
        Swal.fire({
          title: 'Erfolreich!',
          text: 'Dein Gruppenmitglied wurde aktualisiert!',
          icon: 'success',
          confirmButtonColor: '#CB0D33',
        }).then(() => {
          this.ngOnInit();
        });
      });
  }

  copyGroupTokenToClipboard() {
    const el = document.createElement('textarea');
    el.value = this.groupToken;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);

    // Optionally, provide user feedback
    Swal.fire({
      title: 'Einladungscode kopiert!',
      text: 'Der Einladungscode wurde in die Zwischenablage kopiert!',
      icon: 'success',
      confirmButtonColor: '#CB0D33',
    });
  }
}
