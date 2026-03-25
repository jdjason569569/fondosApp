import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-notification-modal',
  templateUrl: './notification-modal.component.html',
  styleUrls: ['./notification-modal.component.css'],
  standalone: true,
  imports: [CommonModule, TranslateModule]
})
export class NotificationModalComponent {
  @Input() show = false;
  @Input() title = '';
  @Input() message = '';
  @Input() mode: 'alert' | 'choice' = 'alert';

  @Output() confirmed = new EventEmitter<'Email' | 'SMS'>();
  @Output() closed = new EventEmitter<void>();

  selected: 'Email' | 'SMS' | null = null;

  /**
   * Selects the notification option chosen by the user.
   */
  select(opt: 'Email' | 'SMS') { this.selected = opt; }
  /**
   * Emits the confirm event with the selected notification option.
   */
  confirm() { if (this.selected) this.confirmed.emit(this.selected); }
  /**
   * Emits the close event and resets the selection.
   */
  close() { this.closed.emit(); this.selected = null; }
}
