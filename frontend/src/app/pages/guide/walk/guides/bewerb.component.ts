import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import GuideBaseComponent from './shared-guide.component';

@Component({
  selector: 'guide-bewerb-component',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `@switch (section) {
    @case (0) {
      <img class="" src="../../../assets/img/guides/bewerb/1.jpg" alt="Bewerb" />

      <p>
        Diese Seite bezieht sich insbesondere auf Niederösterreich. Quelle Siehe:
        <a href="https://www.noe122.at/service/bewerbe/fla-in-bronze-und-silber">
          https://www.noe122.at/service/bewerbe/fla-in-bronze-und-silber</a
        >
      </p>
      <h2>Leistungen abseits des Einsatzes</h2>
      <br />
      Ein Mal im Jahr findet der NÖ Landesfeuerwehrleistungsbewerb statt. An den beiden Bewerbstagen im Juli pilgern hunderte
      Feuerwehren aus ganz Niederösterreich an den jeweiligen Austragungsort, um sich dort im sportlichen Wettkampf zu messen.
      Warum der Bewerb um das Feuerwehrleistungsabzeichen in Bronze und Silber so viele Feuerwehrmitglieder begeistert, ist
      schnell erklärt: man will zeigen, was man kann. In der Disziplin Löschangriff zählen Genauigkeit und Schnelligkeit - jeder
      Handgriff muss sitzen.
      <br />
      <h2>Der idealisierte Löschangriff als Grundlage</h2>
      <br />
      <p>
        Beim Löschangriff heißt es genau arbeiten und die A-Saugschläuche in Windeseile zu kuppeln. Ist dies geschafft, wird
        angegriffen: Mehrere C-Löschleitungen werden ausgezogen - schön langsam nimmt die Angriffsleitung Gestalt an. An
        vorderster Front führen zwei Feuerwehrmitglieder das Strahlrohr. Erst wenn der Befehl "Wasser marsch" ertönt, wird die
        Zeit gestoppt. Die Besten der Besten schaffen den Löschangriff in rund 30 Sekunden - und das fehlerfrei. Um solche
        Höchstleistungen zu erzielen, bereiten sich die Champions der NÖ Feuerwehren bereits Monate vor dem Bewerb intensiv auf
        die Herausforderung vor. Jeder Handgriff, jeder Schritt muss perfekt passen. Und da es sich um einen Teambewerb handelt,
        wird dem Zusammenspiel der einzelnen Mitglieder höchste Aufmerksamkeit geschenkt. Denn: Nur gemeinsam ist man stark.
      </p>
    }
    @default {
      Seite gibt es nicht!
    }
  } `,
})
export default class GuideBewerbComponent extends GuideBaseComponent {
  override _lastSection = 0;
  override _color = 'kmd';
}
