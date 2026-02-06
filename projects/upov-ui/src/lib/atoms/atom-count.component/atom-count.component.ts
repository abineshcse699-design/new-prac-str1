import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-atom-count',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './atom-count.component.html',
  styleUrls: ['./atom-count.component.scss']
})
export class AtomCountComponent {
  @Input() count = 0;
}
