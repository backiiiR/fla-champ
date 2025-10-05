import { Component, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { NgIconComponent, provideIcons, provideNgIconsConfig } from '@ng-icons/core';
import { heroArrowUturnLeft, heroFlag, heroUserGroup, heroUsers } from '@ng-icons/heroicons/outline';
import { AuthService } from '../../../services/authentication.service';
import { GroupService } from '../../../services/group.service';
import { NavigationService } from '../../../services/navigation.service';
import { StorageService } from '../../../services/storage.service';

@Component({
  selector: 'sub-page-create-group',
  standalone: true,
  imports: [NgIconComponent, RouterLink, RouterOutlet, ReactiveFormsModule],
  providers: [
    provideIcons({ heroUserGroup, heroUsers, heroFlag, heroArrowUturnLeft }),
    provideNgIconsConfig({
      size: '1.4em',
    }),
  ],
  templateUrl: './create-group.component.html',
  styleUrl: './create-group.component.scss',
})
export default class CreateGroupComponent implements OnInit {
  public createGroupForm: FormGroup;
  public createUserForm: FormGroup;

  public isClicked = false;
  public step: number = 0;
  public submitError = '';

  private readonly _navService = inject(NavigationService);
  private readonly _authService = inject(AuthService);
  private readonly _groupService = inject(GroupService);
  private _storageService = inject(StorageService);
  private readonly _router = inject(Router);

  ngOnInit(): void {
    this._navService.setTopNavTitle('Neue Gruppe anlegen');

    this.createGroupForm = new FormGroup({
      name: new FormControl('', [Validators.required]),
      memberName: new FormControl('', [Validators.required]),
    });

    this.createUserForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', Validators.required),
    });
  }

  public reset() {
    this.submitError = '';
    this.step = 0;
    this.createGroupForm.reset();
    this.createUserForm.reset();
  }

  public step1() {
    if (!this.createGroupForm.controls['name'].valid) {
      this.createGroupForm.controls['name'].markAsTouched();
      return;
    }

    this.step = 1;
  }

  public step2() {
    if (!this.createGroupForm.valid) {
      this.createGroupForm.controls['memberName'].markAsTouched();
      return;
    }

    this.step = 2;
  }

  public async submit() {
    this.submitError = '';

    if (!this.createUserForm.valid || !this.createGroupForm.valid) {
      this.createUserForm.controls['email'].markAsTouched();
      this.createUserForm.controls['password'].markAsTouched();
      return;
    }

    if (this.isClicked) return;

    this.isClicked = true;

    try {
      await this._authService.register(this.createUserForm.value.email, this.createUserForm.value.password).then(async () => {
        await this._groupService.createGroup(this.createGroupForm.value.name, this.createGroupForm.value.memberName).then(() => {
          this._router.navigate(['group/select-group']);
          this.isClicked = false;
        });
      });
    } catch (error: any) {
      this.submitError = error.message;
      this.isClicked = false;
    }
  }
}
