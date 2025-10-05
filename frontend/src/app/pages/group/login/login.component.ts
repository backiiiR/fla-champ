import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { heroChevronRight, heroPlusCircle } from '@ng-icons/heroicons/outline';
import { AuthService } from '../../../services/authentication.service';
import { NavigationService } from '../../../services/navigation.service';
import GroupTopNavComponent from '../../../components/layout/group-top-navbar/group-top-nav.component';

@Component({
  selector: 'sub-page-login',
  standalone: true,
  imports: [NgIconComponent, RouterLink, RouterOutlet, ReactiveFormsModule, GroupTopNavComponent],
  providers: [provideIcons({ heroPlusCircle, heroChevronRight })],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export default class LoginComponent implements OnInit {
  public loginForm: FormGroup;
  public isClicked = false;
  public submitError = '';

  private _navService = inject(NavigationService);
  private readonly _authService = inject(AuthService);
  private readonly _router = inject(Router);

  ngOnInit(): void {
    this._navService.setTopNavTitle('Einloggen');

    this.loginForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', Validators.required),
    });
  }

  public async submit() {
    if (!this.loginForm.valid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    if (this.isClicked) return;

    this.isClicked = true;

    try {
      await this._authService.login(this.loginForm.value.email, this.loginForm.value.password).then(() => {
        this._router.navigate(['group/select-group']);
        this.isClicked = false;
      });
    } catch (error: any) {
      this.submitError = error.message;
      this.isClicked = false;
    }
  }
}
