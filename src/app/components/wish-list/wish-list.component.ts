import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../models/movie';

@Component({
  selector: 'app-wish-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section>
      <h2>Wish list</h2>
      <p *ngIf="!items.length" class="muted">Votre liste de souhaits est vide.</p>

      <div class="list" *ngIf="items.length">
        <div class="item card" *ngFor="let m of items">
          <div class="left">
            <img *ngIf="m.poster_path" [src]="'https://image.tmdb.org/t/p/w200'+m.poster_path" [alt]="m.title">
          </div>
          <div class="meta">
            <h3>{{m.title}}</h3>
            <p class="muted">{{m.release_date}}</p>
            <div class="actions">
              <button (click)="remove(m.id)" class="remove-btn">Remove</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .muted { color: var(--muted); }
    .list { display:flex; flex-direction:column; gap:1rem; margin-top:1rem; }
    .item {
      display:flex; gap:1rem; align-items:center; padding:0.6rem; background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(0,0,0,0.06));
      border-radius:12px; box-shadow: 0 6px 18px rgba(0,0,0,0.6); transition: transform .12s ease;
      animation: fadeUp .42s both;
    }
    .item:hover{ transform: translateY(-6px); }
    .item img { width:72px; height:auto; border-radius:8px; display:block; }
    .meta h3 { margin:0; color:var(--text); }
    .remove-btn { background:transparent; border:1px solid rgba(255,255,255,0.06); color:var(--text); padding:0.35rem 0.6rem; border-radius:8px; cursor:pointer; transition: background .12s ease; }
    .remove-btn:hover{ background: rgba(255,255,255,0.02); }
  `]
})
export class WishListComponent implements OnInit {
  items: Movie[] = [];
  private storageKey = 'wishlist';

  ngOnInit() {
    this.load();
  }

  private load() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      this.items = raw ? (JSON.parse(raw) as Movie[]) : [];
    } catch {
      this.items = [];
    }
  }

  remove(id?: number) {
    if (!id) return;
    this.items = this.items.filter(m => m.id !== id);
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.items));
    } catch {
      // ignore storage errors
    }
    // optional: keep view in sync (already updated)
  }
}
