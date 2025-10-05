import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import GuideBaseComponent from './shared-guide.component';

@Component({
  selector: 'guide-strm-component',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `@switch (section) {
    @case (0) {
      <div class="w-full my-5 flex flex-row justify-center">
        <div class="shadow-xl rounded-xl relative w-fit">
          <img class="rounded-t-xl" src="../../../assets/img/positions/STRM.svg" width="110" alt="STRM" />
          <div class="h-6 flex justify-center flex-wrap flex-col content-center text-black text-xs font-semibold">STRM</div>
        </div>
      </div>
      <p>
        Der Schlauchtrupp (STR) unterstützt den Wassertrupp bei der Herstellung der Wasserzubringung zur TS. Bedient weiters den
        Verteiler und führt die Schlauchaufsicht durch.
      </p>
      <hr class="my-4 font-semibold border-1 border-gray-500" />
      <p>In der Anfangsaufstellung nimmt der STRM hinter dem STRF bzw. neben dem WTRM Platz.</p>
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
export default class GuideStrmComponent extends GuideBaseComponent {
  override _lastSection = 0;
  override _color = 'str';
}
