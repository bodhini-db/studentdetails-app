import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIconModule],
  template: `
    <aside class="sidebar" [class.collapsed]="isCollapsed">

      <button class="toggle-btn" (click)="toggleSidebar.emit()">
        <span class="toggle-icon" [style.fontSize]="'2.2rem'">{{ isCollapsed ? '»' : '«' }}</span>
      </button>

      <nav class="nav-links">
        <a routerLink="/dashboard/home" routerLinkActive="active"
           (mouseenter)="showTooltip($event, 'Home')" (mouseleave)="hideTooltip()">
          <mat-icon class="icon">home</mat-icon>
          <span class="label" *ngIf="!isCollapsed">Home</span>
        </a>
        <a routerLink="/dashboard/todo" routerLinkActive="active"
           (mouseenter)="showTooltip($event, 'Todo')" (mouseleave)="hideTooltip()">
          <mat-icon class="icon">check_circle</mat-icon>
          <span class="label" *ngIf="!isCollapsed">Todo</span>
        </a>
        <a routerLink="/dashboard/calculator" routerLinkActive="active"
           (mouseenter)="showTooltip($event, 'Calculator')" (mouseleave)="hideTooltip()">
          <mat-icon class="icon">calculate</mat-icon>
          <span class="label" *ngIf="!isCollapsed">Calculator</span>
        </a>
        <a routerLink="/dashboard/students" routerLinkActive="active"
           (mouseenter)="showTooltip($event, 'Students')" (mouseleave)="hideTooltip()">
          <mat-icon class="icon">people</mat-icon>
          <span class="label" *ngIf="!isCollapsed">Students</span>
        </a>
        <a routerLink="/dashboard/files" routerLinkActive="active"
           (mouseenter)="showTooltip($event, 'Files')" (mouseleave)="hideTooltip()">
          <mat-icon class="icon">folder</mat-icon>
          <span class="label" *ngIf="!isCollapsed">Files</span>
        </a>
      </nav>

      <!-- Global tooltip element -->
      <div class="sidebar-tooltip" [class.visible]="tooltipVisible"
           [style.top.px]="tooltipY" [style.left.px]="tooltipX">
        {{ tooltipText }}
      </div>

      <div class="user-section" *ngIf="!isCollapsed">
  <div class="user-info">
    <span class="username">test</span>
    <span class="email">test@gmail.com</span>
  </div>
  <button class="logout-btn" (click)="logout()"><mat-icon>logout</mat-icon> Logout</button>
</div>

<!-- Show just icon when collapsed -->
<div class="user-section-collapsed" *ngIf="isCollapsed"
     (mouseenter)="showTooltip($event, 'Logout')" (mouseleave)="hideTooltip()">
  <button class="logout-icon-btn" (click)="logout()"><mat-icon>logout</mat-icon></button>
</div>

    </aside>
  `,
  styles: [`
    .sidebar {
      width: 300px;
      height: 100vh;
      background: #524c46;
      color: white;
      display: flex;
      flex-direction: column;
      transition: width 0.3s ease;
      overflow: hidden;
      flex-shrink: 0;
      position: relative;
    }

    .sidebar.collapsed {
      width: 80px;
      overflow: visible;   /* ← KEY: allow tooltip to escape when collapsed */
    }

    .toggle-btn {
      background: none;
      border: none;
      color: white;
      cursor: pointer;
      padding: 1rem;
      font-size: 1.2rem;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      width: 100%;
    }

    .sidebar.collapsed .toggle-btn {
      justify-content: center;
    }

    nav {
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    nav a {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.85rem 1rem;
      color: white;
      text-decoration: none;
      transition: background 0.2s;
      position: relative;
    }

    nav a:hover, nav a.active {
      background: #6b6158;
    }

    .icon { font-size: 1.4rem;
    color: #ffffff; }

    /* ── Floating tooltip div ── */
    .sidebar-tooltip {
      position: fixed;
      background: #222;
      color: white;
      padding: 0.45rem 1.1rem;
      border-radius: 8px;
      font-size: 0.9rem;
      font-weight: 500;
      white-space: nowrap;
      pointer-events: none;
      opacity: 0;
      transform: translateX(6px);
      transition: opacity 0.15s ease, transform 0.15s ease;
      z-index: 9999;
      box-shadow: 0 4px 12px rgba(0,0,0,0.35);
    }

    .sidebar-tooltip.visible {
      opacity: 1;
      transform: translateX(10px);
    }

    .user-section {
      padding: 1rem;
      border-top: 1px solid #6b6158;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .user-info {
      display: flex;
      flex-direction: column;
      font-size: 0.8rem;
    }
      .user-section-collapsed {
  padding: 1rem;
  border-top: 1px solid #6b6158;
  display: flex;
  justify-content: center;
}

.logout-icon-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.2rem;
}

    .email { opacity: 0.7; }

    .logout-btn {
      background: #e74c3c;
      border: none;
      color: white;
      padding: 0.5rem;
      border-radius: 4px;
      cursor: pointer;
      width: 100%;
    }
  `]
})
export class SidebarComponent {
  @Input() isCollapsed = false;
  @Output() toggleSidebar = new EventEmitter<void>();

  tooltipVisible = false;
  tooltipText = '';
  tooltipX = 0;
  tooltipY = 0;

  constructor(private authService: AuthService) {}

  showTooltip(event: MouseEvent, label: string) {
    if (!this.isCollapsed) return;   // only show when sidebar is collapsed

    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    this.tooltipText = label;
    this.tooltipX = rect.right + 8;              // 8px gap from sidebar edge
    this.tooltipY = rect.top + rect.height / 2 - 16;  // vertically centered
    this.tooltipVisible = true;
  }

  hideTooltip() {
    this.tooltipVisible = false;
  }

  logout() {
    this.authService.logout();
  }
}