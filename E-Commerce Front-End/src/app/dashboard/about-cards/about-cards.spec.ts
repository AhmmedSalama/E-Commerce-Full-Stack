import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutCards } from './about-cards';

describe('AboutCards', () => {
  let component: AboutCards;
  let fixture: ComponentFixture<AboutCards>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutCards]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AboutCards);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
