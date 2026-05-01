import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideZonelessChangeDetection } from '@angular/core';
import { HeroServiceForLab } from './hero.lab.service';
import { Ihero } from '../../models/ihero';

describe("3-hero service (http) testing:", () => {

    let service: HeroServiceForLab;
    let httpMock: HttpTestingController;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                provideZonelessChangeDetection(),
                HeroServiceForLab,
                provideHttpClient(),
                provideHttpClientTesting()
            ]
        });

        service = TestBed.inject(HeroServiceForLab);
        httpMock = TestBed.inject(HttpTestingController);
    });

    afterEach(() => {
        httpMock.verify();
    });

    it("getHeroes function: send request and receive response successfully", () => {
        const mockHeroes: Ihero[] = [
            { id: 1, name: 'Superman', strength: 100 },
            { id: 2, name: 'Batman', strength: 85 }
        ];

        service.getHeroes().subscribe(heroes => {
            expect(heroes.length).toBe(2);
            expect(heroes).toEqual(mockHeroes);
        });

        const req = httpMock.expectOne('http://localhost:3000/heroes');
        expect(req.request.method).toBe('GET');
        req.flush(mockHeroes);
    });

    it("updateHero function: send request and receive response successfully", () => {
        const updatedHero: Ihero = { id: 1, name: 'Superman Updated', strength: 120 };

        service.updateHero(updatedHero).subscribe(response => {
            expect(response).toEqual(updatedHero);
        });

        const req = httpMock.expectOne('http://localhost:3000/heroes');
        expect(req.request.method).toBe('PUT');
        expect(req.request.body).toEqual(updatedHero);
        req.flush(updatedHero);
    });
});
