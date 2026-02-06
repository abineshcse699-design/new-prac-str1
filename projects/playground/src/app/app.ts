import {Component} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {Footer, Header, type HeaderNavigation} from 'upov-ui';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Footer, Header],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  nav: HeaderNavigation = [
    {label: 'Home', link: '/'},
    {label: 'Atoms', link: '/atoms'},
    {label: 'Molecules', link: '/molecules'},
    {label: 'Organisms', link: '/organisms'},
  ];
}
