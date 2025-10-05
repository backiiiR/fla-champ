import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, OnInit, Output } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'guide-base-component',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: ``,
})
export default class GuideBaseComponent implements OnChanges, OnInit {
  @Input({ alias: 'section', required: true }) section = 0;
  @Output() lastSectionEvent = new EventEmitter<boolean>();
  @Output() navColor = new EventEmitter<string>();

  protected _lastSection = 100;
  protected _color = 'kmd';

  ngOnChanges() {
    if (this.section >= this._lastSection) this.lastSectionEvent.emit(true);
    else this.lastSectionEvent.emit(false);
  }

  ngOnInit() {
    this.navColor.emit(this._color);
  }
}
