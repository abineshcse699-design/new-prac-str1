import {Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {HeroSection} from 'upov-ui';

@Component({
  selector: 'app-overview',
  imports: [RouterLink, HeroSection],
  template: `
    <upov-hero-section title="UPOV UI Design System" subtitle="Component playground for development and testing">
    </upov-hero-section>

    <div class="grid-container">
      <p>
        This playground showcases every component in the UPOV UI library.
        Use the pages below to browse atoms, molecules, and organisms.
      </p>

      <div class="grid gap-lg">
        <a routerLink="/atoms" class="col-12 md:col-4 nav-card">
          <h3>Atoms</h3>
          <p>Basic building blocks: buttons, badges, chips, inputs, icons, flags, spinners, toggles, and more.</p>
        </a>
        <a routerLink="/molecules" class="col-12 md:col-4 nav-card">
          <h3>Molecules</h3>
          <p>Composite components: search inputs, cards, filters, pagination, and empty states.</p>
        </a>
        <a routerLink="/organisms" class="col-12 md:col-4 nav-card">
          <h3>Organisms</h3>
          <p>Complex page sections: hero banners and navigation menus.</p>
        </a>
      </div>
    </div>
  `,
  styles: `
    .nav-card {
      display: block;
      padding: 1.5rem;
      border: 1px solid var(--color-border, #e0e0e0);
      border-radius: 8px;
      text-decoration: none;
      transition: box-shadow 0.2s;

      &:hover {
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
      }

      h3 {
        margin: 0 0 0.5rem;
      }

      p {
        margin: 0;
        font-weight: normal;
      }
    }

    p {
      margin: 1.5rem 0;
    }
  `,

})

export class OverviewPage {}
