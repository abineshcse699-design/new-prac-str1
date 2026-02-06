import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-table-header-cell',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './table-header-cell.component.html',
  styleUrls: ['./table-header-cell.component.scss']
})
export class TableHeaderCellComponent {
  @Input() label!: string;
  @Input() sortable: boolean = false;
}
