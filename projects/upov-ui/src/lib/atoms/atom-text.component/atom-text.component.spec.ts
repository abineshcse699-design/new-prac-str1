import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtomTextComponent } from './atom-text.component';

describe('AtomTextComponent', () => {
  let component: AtomTextComponent;
  let fixture: ComponentFixture<AtomTextComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtomTextComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AtomTextComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
