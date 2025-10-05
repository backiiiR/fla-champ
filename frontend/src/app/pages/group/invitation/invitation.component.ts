import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { NgIconComponent, provideIcons, provideNgIconsConfig } from '@ng-icons/core';
import { heroArrowUturnLeft, heroChevronRight, heroEnvelopeOpen, heroFlag, heroPlusCircle } from '@ng-icons/heroicons/outline';
import { AuthService } from '../../../services/authentication.service';
import { GroupService } from '../../../services/group.service';
import { NavigationService } from '../../../services/navigation.service';

@Component({
  selector: 'sub-page-invitation',
  standalone: true,
  imports: [NgIconComponent, RouterLink, RouterOutlet, ReactiveFormsModule],
  providers: [
    provideIcons({ heroPlusCircle, heroChevronRight, heroEnvelopeOpen, heroFlag, heroArrowUturnLeft }),
    provideNgIconsConfig({}),
  ],
  templateUrl: './invitation.component.html',
  styleUrl: './invitation.component.scss',
})
export default class InvitationComponent implements OnInit {
  private _navService = inject(NavigationService);
  private readonly _authService = inject(AuthService);
  private readonly _groupService = inject(GroupService);
  private readonly _router = inject(Router);

  public invitationForm: FormGroup;
  public createUserForm: FormGroup;

  public step: number = 0;
  public isClicked = false;
  public submitError = '';

  ngOnInit(): void {
    this._navService.setTopNavTitle('Gruppe beitreten');

    this.invitationForm = new FormGroup({
      name: new FormControl('', [Validators.required]),
      token: new FormControl('', [Validators.required]),
    });

    this.createUserForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', Validators.required),
    });
  }

  public reset() {
    this.step = 0;
    this.submitError = '';
    this.invitationForm.reset();
    this.createUserForm.reset();
  }

  step1() {
    if (!this.invitationForm.controls['name'].valid || !this.invitationForm.controls['token'].valid) {
      this.invitationForm.controls['name'].markAsTouched();
      this.invitationForm.controls['token'].markAsTouched();
      return;
    }

    this.step = 1;
  }

  public async submit() {
    this.submitError = '';

    if (!this.createUserForm.valid || !this.invitationForm.valid) {
      this.createUserForm.controls['email'].markAsTouched();
      this.createUserForm.controls['password'].markAsTouched();
      return;
    }

    if (this.isClicked) return;

    this.isClicked = true;

    try {
      await this._authService.register(this.createUserForm.value.email, this.createUserForm.value.password).then(async () => {
        await this._groupService
          .joingGroup({ memberName: this.invitationForm.value.name, access_token: this.invitationForm.value.token })
          .then(() => {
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
