import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CharacteristicGroupComponent } from './characteristic-group.component';

describe('CharacteristicGroupComponent', () => {
  let component: CharacteristicGroupComponent;
  let fixture: ComponentFixture<CharacteristicGroupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CharacteristicGroupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CharacteristicGroupComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
