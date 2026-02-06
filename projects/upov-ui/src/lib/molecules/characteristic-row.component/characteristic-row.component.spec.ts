import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CharacteristicRowComponent } from './characteristic-row.component';

describe('CharacteristicRowComponent', () => {
  let component: CharacteristicRowComponent;
  let fixture: ComponentFixture<CharacteristicRowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CharacteristicRowComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CharacteristicRowComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
