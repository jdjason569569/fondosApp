import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { Fund } from '../../models/fund.model';

@Component({
  selector: 'app-fund-card',
  templateUrl: './fund-card.component.html',
  styleUrls: ['./fund-card.component.css'],
  standalone: true,
  imports: [CommonModule, TranslateModule]
})
export class FundCardComponent {
  @Input() fund!: Fund;
  @Output() subscribe = new EventEmitter<void>();
  @Output() unsubscribe = new EventEmitter<void>();

  /**
   * Emits the subscribe event when the user clicks the join button.
   */
  onSubscribe() { this.subscribe.emit(); }
  /**
   * Emits the unsubscribe event when the user clicks the leave button.
   */
  onUnsubscribe() { this.unsubscribe.emit(); }
}
