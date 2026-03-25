import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardComponent } from './dashboard.component';
import { FundService } from '../../services/fund.service';
import { of } from 'rxjs';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

describe('DashboardComponent', () => {
    let component: DashboardComponent;
    let fixture: ComponentFixture<DashboardComponent>;
    let fundServiceMock: any;

    beforeEach(async () => {
        fundServiceMock = {
            funds$: of([]),
            subscribeToFund: jasmine.createSpy('subscribeToFund').and.returnValue(of(undefined)),
            unsubscribeFromFund: jasmine.createSpy('unsubscribeFromFund').and.returnValue(of(undefined))
        };

        await TestBed.configureTestingModule({
            imports: [DashboardComponent, TranslateModule.forRoot()],
            providers: [
                { provide: FundService, useValue: fundServiceMock }
            ]
        })
            .compileComponents();

        fixture = TestBed.createComponent(DashboardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should open subscribe modal with correct data', () => {
        const mockFund = { id: 1, name: 'Test Fund', minimumAmount: 1000, category: 'Test', subscribed: false };
        component.openSubscribeModal(mockFund);

        expect(component.modal.show).toBeTrue();
        expect(component.modal.title).toBe('DASHBOARD.MODAL.CONFIRM_TITLE');
        expect(component.modal.mode).toBe('choice');
        expect(component.modal.selectedFund).toEqual(mockFund);
    });

    it('should close modal', () => {
        component.modal.show = true;
        component.closeModal();
        expect(component.modal.show).toBeFalse();
    });

    it('should call fundService.subscribeToFund on confirmSubscription', () => {
        const mockFund = { id: 1, name: 'Test Fund', minimumAmount: 1000, category: 'Test', subscribed: false };
        component.modal.selectedFund = mockFund;

        component.confirmSubscription('Email');

        expect(fundServiceMock.subscribeToFund).toHaveBeenCalledWith(1, 'Email');
    });

    it('should call fundService.unsubscribeFromFund on unsubscribe', () => {
        const mockFund = { id: 1, name: 'Test Fund', minimumAmount: 1000, category: 'Test', subscribed: true };
        component.unsubscribe(mockFund);
        expect(fundServiceMock.unsubscribeFromFund).toHaveBeenCalledWith(1);
    });
});
