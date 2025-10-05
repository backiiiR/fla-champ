import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import GuideBaseComponent from './shared-guide.component';

@Component({
  selector: 'guide-me-component',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `@switch (section) {
    @case (0) {
      <div class="w-full my-5 flex flex-row justify-center">
        <div class="shadow-xl rounded-xl relative w-fit">
          <img class="rounded-t-xl" src="../../../assets/img/positions/ME.svg" width="110" alt="ME" />
          <div class="h-6 flex justify-center flex-wrap flex-col content-center text-black text-xs font-semibold">ME</div>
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
    @case (1) {
      <div class="pb-4 w-full flex flex-col items-center text-center">
        <img src="../../../../../assets/img/guides/me/1.png" alt="1" />
      </div>
      <p>
        Der Gruppenkommandant und der Melder begeben sich unverzüglich zum Standort des Verteilers. Es ist kein Fehler, wenn diese
        langsam nach vorne gehen oder zwischendurch auch stehen bleiben. Bleiben der Gruppenkommandant oder der Melder aber im
        Bereich der Tragkraftspritze stehen und sehen beim „Kuppeln der Saugschläuche“ zu, so wird dies als „Falsches Arbeiten“
        bewertet.
      </p>
    }
    @case (2) {
      <div class="pb-4 w-full flex flex-col items-center text-center">
        <img src="../../../../../assets/img/guides/me/2.png" alt="2" />
      </div>
      <p>
        Bis zum Eintreffen des Schlauchtruppführers kann der Melder den Verteiler besetzen. In diesem Falle hat er jedoch die
        Tätigkeiten des Schlauchtruppführers zu verrichten (sonst „Falsches Arbeiten“).
      </p>
    }
    @case (3) {
      <div class="pb-4 w-full flex flex-col items-center text-center">
        <img src="../../../../../assets/img/guides/me/3.png" alt="3" />
      </div>

      <p>
        Endaufstellung Einen Schritt hinter und einen Schritt links vom Gruppenkommandanten, mit Blickrichtung auf den Verteiler.
        (sonst „Falsche Endaufstellung“).
      </p>
    }
    @default {
      Seite gibt es nicht!
    }
  } `,
})
export default class GuideMeComponent extends GuideBaseComponent {
  override _lastSection = 3;
  override _color = 'kmd';
}
