import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtomTableCellComponent } from './atom-table-cell.component';

describe('AtomTableCellComponent', () => {
  let component: AtomTableCellComponent;
  let fixture: ComponentFixture<AtomTableCellComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtomTableCellComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AtomTableCellComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
