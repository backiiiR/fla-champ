import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgIconComponent, provideIcons, provideNgIconsConfig } from '@ng-icons/core';
import { heroBoltSolid, heroHomeSolid, heroInformationCircleSolid, heroUserGroupSolid } from '@ng-icons/heroicons/solid';

@Component({
  selector: 'bottom-nav',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NgIconComponent, RouterLink, RouterLinkActive],
  providers: [
    provideIcons({ heroHomeSolid, heroInformationCircleSolid, heroUserGroupSolid, heroBoltSolid }),
    provideNgIconsConfig({
      size: '1.4em',
    }),
  ],
  templateUrl: './bottom-nav.component.html',
})
export default class BottomNavComponent implements OnInit {
  private _router = inject(Router);
  private _route = inject(ActivatedRoute);

  public items: { route: string; label: string; icon: string; isActive?: boolean }[] = [
    { route: '', label: 'Home', icon: 'heroHomeSolid' },
    { route: 'guide', label: 'Guide', icon: 'heroInformationCircleSolid' },
    { route: 'run', label: 'Übung', icon: 'heroBoltSolid' },
    { route: 'group', label: 'Gruppe', icon: 'heroUserGroupSolid' },
  ];

  async ngOnInit() {
    this._router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        const route = this._route.firstChild?.snapshot.routeConfig?.path;
        if (route) {
          this.updateActiveRoute(route);
        } else {
          // If route is '', set Home tab as active
          this.updateActiveRoute('');
        }
      }
    });
  }

  updateActiveRoute(route: string) {
    this.items.forEach((item) => {
      item.isActive = item.route === route;
    });
  }

  goTo(route: string) {
    this.updateActiveRoute(route);
    this._router.navigate([route], { relativeTo: this._route });
  }
}
