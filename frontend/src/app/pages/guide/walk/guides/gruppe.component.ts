import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Position } from '@common/index';
import GuideBaseComponent from './shared-guide.component';

@Component({
  selector: 'guide-gruppe-component',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `@switch (section) {
    @case (0) {
      <img class="" src="../../../assets/img/guides/gruppe/1.png" alt="Gruppe" />

      <p>
        Der Löschangriff beim Bewerb stellt den idealisierten Löschangriff eines echten Brandeinsatzes dar. (Siehe auch:
        <a href="https://de.wikipedia.org/wiki/Gruppe_(Feuerwehr)">Wikipedia</a>) Die Bewerbsgruppe besteht dazu aus 9
        Mitgliedern:
      </p>
      <br />
      <ul>
        @for (pos of positionList; track $index) {
          <li>{{ pos }}</li>
        }
      </ul>
      <br />
      <p>
        Mehr Informationen über die einzelnen Positionen finden sich bei den entsprechenden Guides. Bei einem technischen Einsatz
        gibt es anstelle des Angriffsttrupps einen Rettungstrupp, anstelle des Wassertrupps einen Sicherungstrupp und anstelle des
        Schlauchtrupps einen Gerätetrupp.
      </p>
    }
    @default {
      Seite gibt es nicht!
    }
  } `,
})
export default class GuideGruppeComponent extends GuideBaseComponent {
  override _lastSection = 0;
  override _color = 'kmd';
  public positionList = Object.values(Position);
}
