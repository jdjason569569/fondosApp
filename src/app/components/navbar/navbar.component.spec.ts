import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NavbarComponent } from './navbar.component';
import { FundService } from '../../services/fund.service';
import { of } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';

describe('NavbarComponent', () => {
    let component: NavbarComponent;
    let fixture: ComponentFixture<NavbarComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [NavbarComponent, TranslateModule.forRoot()]
        })
            .compileComponents();

        fixture = TestBed.createComponent(NavbarComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should display the app logo', () => {
        const logoElement = fixture.nativeElement.querySelector('.logo-accent');
        expect(logoElement.textContent).toContain('InvestmentApp');
    });
});
