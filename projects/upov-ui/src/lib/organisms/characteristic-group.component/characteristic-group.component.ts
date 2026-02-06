import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatExpansionModule } from '@angular/material/expansion';
import { GroupHeaderComponent } from '../../atoms/group-header.component/group-header.component';
import { CharacteristicRowComponent } from '../../molecules/characteristic-row.component/characteristic-row.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-characteristic-group',
  standalone: true,
  imports: [
    CommonModule,
    MatExpansionModule,
    GroupHeaderComponent,
    CharacteristicRowComponent
  ],
  templateUrl: './characteristic-group.component.html',
  styleUrls: ['./characteristic-group.component.scss']
})
export class CharacteristicGroupComponent {
  @Input() group!: any;
  @Output() delete = new EventEmitter<number>();
}
