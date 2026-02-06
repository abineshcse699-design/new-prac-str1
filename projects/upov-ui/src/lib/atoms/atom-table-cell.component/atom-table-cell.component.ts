import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-atom-table-cell',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './atom-table-cell.component.html',
  styleUrls: ['./atom-table-cell.component.scss']
})
export class AtomTableCellComponent {
  @Input() value: string | null | undefined = '';
}
