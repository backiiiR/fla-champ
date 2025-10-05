import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { heroClock } from '@ng-icons/heroicons/outline';
import { initFlowbite } from 'flowbite';
import BottomNavComponent from './components/layout/bottom-navbar/bottom-nav.component';
import TopNavComponent from './components/layout/top-navbar/top-nav.component';
import InfoPage from './pages/home/home.component';
import { NavigationService } from './services/navigation.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgIconComponent, CommonModule, RouterOutlet, InfoPage, BottomNavComponent, TopNavComponent],
  providers: [provideIcons({ heroClock })],
  templateUrl: './app.component.html',
})
export default class AppComponent implements OnInit {
  private _navService = inject(NavigationService);
  public signalMainBottomNav = this._navService.getShowMainBottomNavigation();
  public signalMainTopNav = this._navService.getShowMainTopNavigation();

  public $topNavHeight = this._navService.getTopNavHeight();
  public $bottomNavHeight = this._navService.getBottomNavHeight();

  ngOnInit() {
    initFlowbite();
  }
}
