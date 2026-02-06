import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-characteristic-row',
  standalone: true,
  templateUrl: './characteristic-row.component.html',
  styleUrls: ['./characteristic-row.component.scss']
})
export class CharacteristicRowComponent {
  @Input() row!: {
    value: string;
    varieties: string;
    notes: number;
  };
}
