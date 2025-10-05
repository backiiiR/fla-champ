import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../services/authentication.service';
import { NavigationService } from '../../services/navigation.service';

@Component({
  selector: 'main-page-group',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './group.component.html',
  styleUrl: './group.component.scss',
})
export default class GroupComponent implements OnInit {
  private _navService = inject(NavigationService);
  private readonly _authService = inject(AuthService);
  private readonly _router = inject(Router);

  ngOnInit(): void {
    this._navService.setTopNavTitle('');
  }
}
