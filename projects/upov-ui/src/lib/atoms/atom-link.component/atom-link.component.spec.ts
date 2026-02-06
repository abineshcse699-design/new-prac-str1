import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtomLinkComponent } from './atom-link.component';

describe('AtomLinkComponent', () => {
  let component: AtomLinkComponent;
  let fixture: ComponentFixture<AtomLinkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtomLinkComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AtomLinkComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
