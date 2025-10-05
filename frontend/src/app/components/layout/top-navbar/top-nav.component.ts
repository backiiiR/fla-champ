import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { NgIconComponent, provideIcons, provideNgIconsConfig } from '@ng-icons/core';
import { heroChevronLeft } from '@ng-icons/heroicons/outline';
import { NavigationService } from '../../../services/navigation.service';

@Component({
  selector: 'top-nav',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NgIconComponent],
  providers: [
    provideIcons({ heroChevronLeft }),
    provideNgIconsConfig({
      size: '1em',
    }),
  ],
  templateUrl: './top-nav.component.html',
})
export default class TopNavComponent {
  private _router = inject(Router);
  private _route = inject(ActivatedRoute);
  private _navService = inject(NavigationService);
  public $title = this._navService.getTopNavTitle();

  call() {
    const call = this._navService.getCallback();
    if (typeof call === 'string') this._router.navigate([call], {});
    else call();
  }
}
