import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActionDotsComponen } from './action-dots.componen';

describe('ActionDotsComponen', () => {
  let component: ActionDotsComponen;
  let fixture: ComponentFixture<ActionDotsComponen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActionDotsComponen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActionDotsComponen);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
