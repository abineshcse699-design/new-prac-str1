import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DeleteButtonComponent } from '../../atoms/delete-button.component/delete-button.component';

@Component({
  selector: 'app-group-header',
  standalone: true,
  imports: [DeleteButtonComponent],
  templateUrl: './group-header.component.html',
  styleUrls: ['./group-header.component.scss']
})
export class GroupHeaderComponent {
  @Input() id!: number;
  @Input() code!: string;
  @Input() level!: string;
  @Input() title!: string;

  @Output() delete = new EventEmitter<void>();
}
