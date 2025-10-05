import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import GuideBaseComponent from './shared-guide.component';

@Component({
  selector: 'guide-gkdt-component',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `@switch (section) {
    @case (0) {
      <div class="w-full my-5 flex flex-row justify-center">
        <div class="shadow-xl rounded-xl relative w-fit">
          <img class="rounded-t-xl" src="../../../assets/img/positions/GKDT.svg" width="110" alt="GKDT" />
          <div class="h-6 flex justify-center flex-wrap flex-col content-center text-black text-xs font-semibold">GKDT</div>
        </div>
      </div>
      <p>
        Der Melder ist in erster Linie für die Befehls-übermittlung zuständig und hält sich dafür in der Nähe des
        Gruppenkommandanten auf. Des weiteren steht er dem Kommandanten für besondere Aufgaben zur Verfügung.
      </p>
      <hr class="my-4 font-semibold border-1 border-gray-500" />
      <p>In der Anfangsaufstellung nimmt der ME hinter dem Maschinisten Platz.</p>
      <img class="py-4" src="../../../../../assets/img/guides/aufstellung.png" alt="Aufstellung" />
      <p>
        Der Gruppenkommandant tritt vor und meldet dem Hauptbewerter das Antreten der Bewerbsgruppe. Anschließend gibt er den
        Angriffsbefehl. Mit “...vor!” beginnt der Löschangriff.
      </p>
    }
    @default {
      Seite gibt es nicht!
    }
  } `,
})
export default class GuideGkdtComponent extends GuideBaseComponent {
  override _lastSection = 0;
  override _color = 'kmd';
}
