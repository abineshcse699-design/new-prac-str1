import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtomIconButtonComponent } from './atom-icon-button.component';

describe('AtomIconButtonComponent', () => {
  let component: AtomIconButtonComponent;
  let fixture: ComponentFixture<AtomIconButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtomIconButtonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AtomIconButtonComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
