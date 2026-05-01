import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { MessagesForLab } from './messages.lab';
import { MessageService } from '../../services/message/message.service';

describe("2-message component testing:", () => {

    let fixture: ComponentFixture<MessagesForLab>;
    let messageService: MessageService;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [MessagesForLab],
            providers: [
                provideZonelessChangeDetection(),
                MessageService
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(MessagesForLab);
        messageService = TestBed.inject(MessageService);
    });

    it("expect component template to be empty", () => {
        fixture.detectChanges();
        const container = fixture.nativeElement.querySelector('#container');
        expect(container).toBeNull();
    });

    it("then expect div.msg to have the messages after setting it", () => {
        messageService.add('Hello World');
        messageService.add('Test Message');
        fixture.detectChanges();

        const msgDivs = fixture.nativeElement.querySelectorAll('.msg');
        expect(msgDivs.length).toBe(2);
        expect(msgDivs[0].textContent).toContain('Hello World');
        expect(msgDivs[1].textContent).toContain('Test Message');
    });
});
