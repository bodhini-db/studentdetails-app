import { Component, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="header">
      <div class="header-left">
        
        <h1 class="title">Dashboard</h1>
      </div>

      <div class="header-right">
        <span class="user">Welcome</span>
      </div>
    </header>
  `,
  // styles: [`
    
  //   .header {
  //     height: 60px;
  //     background: #ac6f3e;
  //     color: white;
  //     display: flex;
  //     justify-content: space-between;
  //     align-items: center;
  //     padding: 0 1rem;
  //     box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  //   }

  //   .header-left {
  //     display: flex;
  //     align-items: center;
  //     gap: 1rem;
  //   }

  //   .menu-btn {
  //     font-size: 1.4rem;
  //     background: none;
  //     border: none;
  //     color: white;
  //     cursor: pointer;
  //   }

  //   .title {
  //     margin: 0;
  //     font-size: 1.3rem;
  //   }

  //   .header-right {
  //     font-size: 0.9rem;
  //   }
  // `]
  styles: [`
    .header {
      height: 60px;
      background: #ac6f3e;
      color: white;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 1rem;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
  `]
})
export class HeaderComponent {
  toggleSidebar = output<void>();
}

// header styles — remove position: fixed, top, left, z-index
styles: [`
  .header {
    height: 60px;
    width: 100%;
    /* NO position: fixed */
  }
`]