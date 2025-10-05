import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Position } from '@common/index';
import { NavigationService } from '../../services/navigation.service';

@Component({
  selector: 'main-page-guide',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './guide.component.html',
})
export default class GuidePage implements OnInit {
  private _navService = inject(NavigationService);
  public positionList = Object.keys(Position);

  ngOnInit() {
    this._navService.setTopNavTitle('Info');
  }
}
