import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import GuideBaseComponent from './shared-guide.component';

@Component({
  selector: 'guide-atrf-component',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `@switch (section) {
    @case (0) {
      <div class="w-full my-5 flex flex-row justify-center">
        <div class="shadow-xl rounded-xl relative w-fit">
          <img class="rounded-t-xl" src="../../../assets/img/positions/ATRF.svg" width="110" alt="ATRF" />
          <div class="h-6 flex justify-center flex-wrap flex-col content-center text-black text-xs font-semibold">ATRF</div>
        </div>
      </div>
      <p>
        Der Angriffstrupp (ATR) nimmt den ersten Löschangriff vor und führt Mensch- und Tierrettung durch. Wenn erforderlich,
        stellt der ATR die Zubringleitung von der TS zum Verteiler sowie die erste Löschleitung her.
      </p>
      <hr class="my-4 font-semibold border-1 border-gray-500" />
      <p>In der Anfangsaufstellung nimmt der ATRF vorne zwischen MA und WTRF Platz.</p>
      <img class="py-4" src="../../../../../assets/img/guides/aufstellung.png" alt="Aufstellung" />
      <p>
        Der Gruppenkommandant tritt vor und meldet dem Hauptbewerter das Antreten der Bewerbsgruppe. Anschließend gibt er den
        Angriffsbefehl. Mit “...vor!” beginnt der Löschangriff.
      </p>
    }
    @case (0) {}
    @default {
      Seite gibt es nicht!
    }
  } `,
})
export default class GuideAtrfComponent extends GuideBaseComponent {
  override _lastSection = 0;
  override _color = 'atr';
}
