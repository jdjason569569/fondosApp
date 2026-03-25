import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NotificationModalComponent } from './notification-modal.component';
import { TranslateModule } from '@ngx-translate/core';

describe('NotificationModalComponent', () => {
    let component: NotificationModalComponent;
    let fixture: ComponentFixture<NotificationModalComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [NotificationModalComponent, TranslateModule.forRoot()]
        })
            .compileComponents();

        fixture = TestBed.createComponent(NotificationModalComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should not show modal when show is false', () => {
        component.show = false;
        fixture.detectChanges();
        const overlay = fixture.nativeElement.querySelector('.modal-overlay');
        expect(overlay).toBeNull();
    });

    it('should show modal when show is true', () => {
        component.show = true;
        fixture.detectChanges();
        const overlay = fixture.nativeElement.querySelector('.modal-overlay');
        expect(overlay).not.toBeNull();
    });

    it('should display the correct title and message', () => {
        component.show = true;
        component.title = 'Test Title';
        component.message = 'Test Message';
        fixture.detectChanges();
        const titleElement = fixture.nativeElement.querySelector('h3');
        const messageElement = fixture.nativeElement.querySelector('p');
        expect(titleElement.textContent).toContain('Test Title');
        expect(messageElement.textContent).toContain('Test Message');
    });

    it('should show choice container only in choice mode', () => {
        component.show = true;
        component.mode = 'choice';
        fixture.detectChanges();
        let choiceContainer = fixture.nativeElement.querySelector('.choice-container');
        expect(choiceContainer).not.toBeNull();

        component.mode = 'alert';
        fixture.detectChanges();
        choiceContainer = fixture.nativeElement.querySelector('.choice-container');
        expect(choiceContainer).toBeNull();
    });

    it('should emit closed event when close button is clicked', () => {
        spyOn(component.closed, 'emit');
        component.show = true;
        fixture.detectChanges();
        const closeBtn = fixture.nativeElement.querySelector('.btn-close');
        closeBtn.click();
        expect(component.closed.emit).toHaveBeenCalled();
    });

    it('should emit confirmed event with selected option', () => {
        spyOn(component.confirmed, 'emit');
        component.show = true;
        component.mode = 'choice';
        component.selected = 'Email';
        fixture.detectChanges();
        const confirmBtn = fixture.nativeElement.querySelector('.btn-confirm');
        confirmBtn.click();
        expect(component.confirmed.emit).toHaveBeenCalledWith('Email');
    });

    it('should disable confirm button if no option is selected', () => {
        component.show = true;
        component.mode = 'choice';
        component.selected = null;
        fixture.detectChanges();
        const confirmBtn = fixture.nativeElement.querySelector('.btn-confirm');
        expect(confirmBtn.disabled).toBeTrue();
    });
});
