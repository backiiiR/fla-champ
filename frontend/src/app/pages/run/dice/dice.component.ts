import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Position } from '@common/index';
import { NgIconComponent, provideIcons, provideNgIconsConfig } from '@ng-icons/core';
import { heroArrowPath } from '@ng-icons/heroicons/outline';
import { NavigationService } from '../../../services/navigation.service';

@Component({
  selector: 'sub-page-dice',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NgIconComponent],
  providers: [provideIcons({ heroArrowPath }), provideNgIconsConfig({})],
  templateUrl: './dice.component.html',
})
export default class DicePage implements OnInit, OnDestroy {
  private _navService = inject(NavigationService);

  public openPositionsList = Object.keys(Position);
  public drawnPositionsList: typeof this.openPositionsList = [];
  public drawnPosition = '';

  ngOnInit() {
    this._navService.setTopNavTitle(`back`);
    this._navService.setTopNavCallback('run');
  }

  ngOnDestroy() {
    this._navService.resetTopNavTitle();
    this._navService.resetTopNavCallback();
  }

  roll() {
    const randomIndex = Math.floor(Math.random() * this.openPositionsList.length);
    this.drawnPosition = this.openPositionsList.splice(randomIndex, 1)[0];
    this.drawnPositionsList.push(this.drawnPosition);
  }

  reset() {
    this.openPositionsList = Object.keys(Position);
    this.drawnPositionsList = [];
    this.drawnPosition = '';
  }
}
