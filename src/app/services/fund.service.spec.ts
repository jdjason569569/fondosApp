import { TestBed } from '@angular/core/testing';
import { FundService } from './fund.service';

describe('FundService', () => {
    let service: FundService;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(FundService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should have initial balance of 500,000', (done: DoneFn) => {
        service.balance$.subscribe(balance => {
            expect(balance).toBe(500000);
            done();
        });
    });

    it('should subscribe to a fund and decrease balance', (done: DoneFn) => {
        service.subscribeToFund(1, 'Email').subscribe(() => {
            service.balance$.subscribe(balance => {
                expect(balance).toBe(500000 - 75000); // FPV_BTG_PACTUAL_RECAUDADORA is 75,000
                done();
            });
        });
    });

    it('should return error if balance is insufficient', (done: DoneFn) => {
        service.subscribeToFund(4, 'Email').subscribe(); // 250,000. Balance: 250,000
        service.subscribeToFund(2, 'Email').subscribe(); // 125,000. Balance: 125,000
        service.subscribeToFund(5, 'Email').subscribe(); // 100,000. Balance: 25,000

        service.subscribeToFund(1, 'Email').subscribe({
            error: (err) => {
                expect(err.message).toContain('Insufficient balance');
                done();
            }
        });
    });
});
