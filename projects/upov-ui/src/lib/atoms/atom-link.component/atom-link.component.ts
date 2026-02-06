import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-atom-link',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './atom-link.component.html',
  styleUrls: ['./atom-link.component.scss']
})
export class AtomLinkComponent {
  @Input() text = '';
}
