import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-table-cell',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './table-cell.component.html',
  styleUrls: ['./table-cell.component.scss']
})
export class TableCellComponent {
  @Input() value: string = '';
  @Input() variant: 'default' | 'link' | 'actions' = 'default';
}
