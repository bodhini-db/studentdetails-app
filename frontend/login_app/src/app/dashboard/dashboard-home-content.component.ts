// dashboard-home-content.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard-home-content',
  standalone: true,
  imports: [CommonModule],
  template: `
    
      <section class="dashboard-home" alingn="center">
        <h1>Dashboard Home</h1><br>

        <h2>Use the sidebar to navigate between Todo, Calculator, Student page and Files.</h2>
      </section>
    
  `,
  styles: [`
    .dashboard-home {
      padding: 2rem;
    }

    h1 {
      margin: 0 0 1rem 0;
      color: #2c3e50;
    }

    p {
      color: #4a4a4a;
      max-width: 620px;
      line-height: 1.5;
    }
  `]
})
export class DashboardHomeContentComponent {}