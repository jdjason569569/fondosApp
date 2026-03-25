import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { FundService } from '../../services/fund.service';

@Component({
  selector: 'app-history',
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.css'],
  standalone: true,
  imports: [CommonModule, TranslateModule]
})
export class HistoryComponent {
  transactions$ = this.fundService.transactions$;
  constructor(private fundService: FundService) { }
}
