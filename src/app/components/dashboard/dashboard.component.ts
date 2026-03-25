import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { FundService } from '../../services/fund.service';
import { Fund } from '../../models/fund.model';
import { FundCardComponent } from '../fund-card/fund-card.component';
import { HistoryComponent } from '../history/history.component';
import { NotificationModalComponent } from '../../shared/components/notification-modal/notification-modal.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    FundCardComponent,
    HistoryComponent,
    NotificationModalComponent
  ]
})
export class DashboardComponent {
  funds$ = this.fundService.funds$;
  balance$ = this.fundService.balance$;
  currentLang: string;

  modal = {
    show: false,
    title: '',
    message: '',
    mode: 'alert' as 'alert' | 'choice',
    selectedFund: null as Fund | null
  };

  constructor(
    private fundService: FundService,
    private translate: TranslateService
  ) {
    this.currentLang = this.translate.currentLang;
  }

  /**
   * Switches the application's language and updates the state.
   */
  changeLanguage(lang: string) {
    this.translate.use(lang);
    this.currentLang = lang;
  }


  /**
   * Opens the confirmation modal for subscribing to a fund.
   */
  openSubscribeModal(fund: Fund) {
    this.translate.get('DASHBOARD.MODAL.CONFIRM_MSG', {
      name: fund.name,
      amount: fund.minimumAmount
    }).subscribe(msg => {
      this.modal = {
        show: true,
        title: this.translate.instant('DASHBOARD.MODAL.CONFIRM_TITLE'),
        message: msg,
        mode: 'choice',
        selectedFund: fund
      };
    });
  }

  /**
   * Proceeds with the subscription after user confirmation in the modal.
   */
  confirmSubscription(notificationType: 'Email' | 'SMS') {
    if (this.modal.selectedFund) {
      const fundName = this.modal.selectedFund.name;
      this.fundService.subscribeToFund(this.modal.selectedFund.id, notificationType).subscribe({
        next: () => {
          this.translate.get('DASHBOARD.MODAL.SUCCESS_MSG', { name: fundName }).subscribe(msg => {
            this.showSuccess(msg);
          });
        },
        error: (err) => {
          this.showError(err.message);
        }
      });
    }
  }

  /**
   * Unsubscribes the user from a fund and shows a success notification.
   */
  unsubscribe(fund: Fund) {
    this.fundService.unsubscribeFromFund(fund.id).subscribe({
      next: () => {
        this.translate.get('DASHBOARD.MODAL.LEAVE_MSG', { name: fund.name }).subscribe(msg => {
          this.showSuccess(msg);
        });
      },
      error: (err) => {
        this.showError(err.message);
      }
    });
  }

  /**
   * Updates the modal to show a success message.
   */
  showSuccess(msg: string) {
    this.modal = {
      show: true,
      title: this.translate.instant('DASHBOARD.MODAL.SUCCESS_TITLE'),
      message: msg,
      mode: 'alert',
      selectedFund: null
    };
  }

  /**
   * Updates the modal to show an error message.
   */
  showError(msg: string) {
    this.modal = {
      show: true,
      title: this.translate.instant('DASHBOARD.MODAL.ERROR_TITLE'),
      message: msg,
      mode: 'alert',
      selectedFund: null
    };
  }

  /**
   * Closes the notification modal.
   */
  closeModal() {
    this.modal.show = false;
  }
}
