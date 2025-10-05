import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import GuideBaseComponent from './shared-guide.component';

@Component({
  selector: 'guide-bahn-component',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `@switch (section) {
    @case (0) {
      <img class="" src="../../../assets/img/guides/bahn/3.png" alt="Bahn" />
    }
    @case (1) {
      <img class="" src="../../../assets/img/guides/bahn/1.png" alt="Bahn" />
    }
    @case (2) {
      <img class="" src="../../../assets/img/guides/bahn/2.png" alt="Bahn" />
    }
    @default {
      Seite gibt es nicht!
    }
  } `,
})
export default class GuideBahnComponent extends GuideBaseComponent {
  override _lastSection = 2;
  override _color = 'kmd';
}
