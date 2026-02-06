import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-atom-text',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './atom-text.component.html',
  styleUrls: ['./atom-text.component.scss']
})
export class AtomTextComponent {
  @Input() text = '';
  @Input() muted = false;
}
