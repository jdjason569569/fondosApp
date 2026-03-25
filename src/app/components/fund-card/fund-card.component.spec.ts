import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FundCardComponent } from './fund-card.component';
import { TranslateModule } from '@ngx-translate/core';

describe('FundCardComponent', () => {
    let component: FundCardComponent;
    let fixture: ComponentFixture<FundCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [FundCardComponent, TranslateModule.forRoot()]
        })
            .compileComponents();

        fixture = TestBed.createComponent(FundCardComponent);
        component = fixture.componentInstance;
        component.fund = { id: 1, name: 'FPV_TEST', minimumAmount: 100000, category: 'FPV', subscribed: false };
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should display the fund name and category', () => {
        const nameElement = fixture.nativeElement.querySelector('h3');
        const categoryElement = fixture.nativeElement.querySelector('.category');
        expect(nameElement.textContent).toContain('FPV_TEST');
        expect(categoryElement.textContent).toContain('FPV');
    });

    it('should show join button when not subscribed', () => {
        component.fund.subscribed = false;
        fixture.detectChanges();
        const joinBtn = fixture.nativeElement.querySelector('.btn-primary');
        const leaveBtn = fixture.nativeElement.querySelector('.btn-danger');
        expect(joinBtn).not.toBeNull();
        expect(leaveBtn).toBeNull();
    });

    it('should show leave button when subscribed', () => {
        component.fund.subscribed = true;
        fixture.detectChanges();
        const joinBtn = fixture.nativeElement.querySelector('.btn-primary');
        const leaveBtn = fixture.nativeElement.querySelector('.btn-danger');
        expect(joinBtn).toBeNull();
        expect(leaveBtn).not.toBeNull();
    });

    it('should emit subscribe event when join button is clicked', () => {
        spyOn(component.subscribe, 'emit');
        component.fund.subscribed = false;
        fixture.detectChanges();
        const joinBtn = fixture.nativeElement.querySelector('.btn-primary');
        joinBtn.click();
        expect(component.subscribe.emit).toHaveBeenCalled();
    });

    it('should emit unsubscribe event when leave button is clicked', () => {
        spyOn(component.unsubscribe, 'emit');
        component.fund.subscribed = true;
        fixture.detectChanges();
        const leaveBtn = fixture.nativeElement.querySelector('.btn-danger');
        leaveBtn.click();
        expect(component.unsubscribe.emit).toHaveBeenCalled();
    });
});
