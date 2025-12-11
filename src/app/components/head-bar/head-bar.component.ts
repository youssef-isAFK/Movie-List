import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-head-bar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <header class="head">
      <h1 class="logo">Movie<span class="dot">•</span>List</h1>
      <nav>
        <a routerLink="/wishlist" class="wish-btn" aria-label="Wish list">
          <span class="heart" aria-hidden="true">♥</span>
          <span class="wishlist">Wish list</span>
        </a>
      </nav>
    </header>
  `,
  styles: [`
    .head {
      display:flex;
      justify-content:space-between;
      align-items:center;
      padding:0.9rem 1rem;
      background: linear-gradient(90deg, rgba(255,212,0,0.04), rgba(53,231,198,0.01));
      color: var(--text);
      border-bottom: 1px solid rgba(255,255,255,0.03);
      position: sticky;
      top: 0;
      z-index: 50;
      backdrop-filter: blur(4px);
    }
    .logo { margin:0; font-size:1.25rem; letter-spacing:0.3px; color:var(--text); font-weight:700; display:flex; align-items:center; gap:.35rem; }
    .dot { color:var(--accent); font-weight:900; transform: translateY(-1px); }
    .wish-btn { color: var(--text); text-decoration:none; display:flex; gap:0.5rem; align-items:center; padding:0.25rem 0.6rem; border-radius:8px; transition: background .12s ease, transform .12s ease; }
    .wish-btn:hover{ transform: translateY(-2px); background: rgba(255,255,255,0.02); }
    .heart { color: var(--accent); font-size:1.05rem; line-height:1; }
  `]
})
export class HeadBarComponent {}
