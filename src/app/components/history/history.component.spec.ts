import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HistoryComponent } from './history.component';
import { FundService } from '../../services/fund.service';
import { of } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';

describe('HistoryComponent', () => {
    let component: HistoryComponent;
    let fixture: ComponentFixture<HistoryComponent>;
    let fundServiceMock: any;

    beforeEach(async () => {
        fundServiceMock = {
            transactions$: of([])
        };

        await TestBed.configureTestingModule({
            imports: [HistoryComponent, TranslateModule.forRoot()],
            providers: [
                { provide: FundService, useValue: fundServiceMock }
            ]
        })
            .compileComponents();

        fixture = TestBed.createComponent(HistoryComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should show empty message when there are no transactions', () => {
        fixture.detectChanges();
        const compiled = fixture.nativeElement;
        expect(compiled.querySelector('.empty-msg').textContent).toContain('HISTORY.EMPTY');
    });

    it('should display transactions when they exist', () => {
        const mockTx: any[] = [
            { id: '123', fundId: 1, fundName: 'Test Fund', type: 'SUBSCRIPTION', amount: 50000, date: new Date() }
        ];
        component.transactions$ = of(mockTx);
        fixture.detectChanges();

        const rows = fixture.nativeElement.querySelectorAll('tbody tr');
        expect(rows.length).toBe(1);
        expect(rows[0].querySelector('td:nth-child(2)').textContent).toContain('Test Fund');
    });
});
