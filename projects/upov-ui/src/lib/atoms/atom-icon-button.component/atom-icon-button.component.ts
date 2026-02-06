import { Component, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-atom-icon-button',
  standalone: true,
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './atom-icon-button.component.html',
  styleUrls: ['./atom-icon-button.component.scss']
})
export class AtomIconButtonComponent {
  @Input() icon = '';
}
