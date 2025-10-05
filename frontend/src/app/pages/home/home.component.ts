import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FileOpener } from '@capacitor-community/file-opener';
import { NavigationService } from '../../services/navigation.service';

@Component({
  selector: 'main-page-home',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './home.component.html',
})
export default class HomePage implements OnInit {
  private _navService = inject(NavigationService);

  ngOnInit() {
    this._navService.setTopNavTitle('Home');
  }

  async openPdf() {
    try {
      await FileOpener.open({ filePath: 'assets/pdf/bestimmungen.pdf', contentType: 'application/pdf', openWithDefault: true });
    } catch (error) {
      window.open('assets/pdf/bestimmungen.pdf', '_self');
    }
  }
}
