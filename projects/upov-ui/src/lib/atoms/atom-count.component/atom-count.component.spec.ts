import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtomCountComponent } from './atom-count.component';

describe('AtomCountComponent', () => {
  let component: AtomCountComponent;
  let fixture: ComponentFixture<AtomCountComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtomCountComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AtomCountComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
