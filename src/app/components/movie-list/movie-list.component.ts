import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { SearchBarComponent } from '../search-bar/search-bar.component';
import { Movie } from '../../models/movie';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, SearchBarComponent, RouterLink],
  template: `
    <app-search-bar (search)="searchMovieByTitle($event)"></app-search-bar>

    <ng-container *ngIf="movies && movies.length; else noMovies">
      <div class="grid">
        <div class="card" *ngFor="let m of movies">
          <!-- open modal on click instead of route navigation -->
          <a href="#" (click)="openModal(m); $event.preventDefault()">
            <img *ngIf="m.poster_path" [src]="'https://image.tmdb.org/t/p/w200'+m.poster_path" alt="{{m.title}}">
            <h3>{{m.title}}</h3>
            <p class="date">{{m.release_date}}</p>
          </a>
        </div>
      </div>
    </ng-container>

    <ng-template #noMovies>
      <p>No movies found.</p>
    </ng-template>

    <!-- Modal -->
    <div class="modal-backdrop" *ngIf="selectedMovie" (click)="closeModal()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <button class="close" (click)="closeModal()" aria-label="Close">&times;</button>
        <div class="modal-body">
          <div class="left">
            <img *ngIf="selectedMovie.poster_path" [src]="'https://image.tmdb.org/t/p/w300'+selectedMovie.poster_path" [alt]="selectedMovie.title">
          </div>
          <div class="right">
            <h2>{{selectedMovie.title}}</h2>
            <p class="muted" *ngIf="selectedMovie.original_title && selectedMovie.original_title !== selectedMovie.title">{{selectedMovie.original_title}}</p>
            <p><strong>Release:</strong> {{selectedMovie.release_date}}</p>
            <p><strong>Rating:</strong> {{selectedMovie.vote_average}} <span class="muted">({{selectedMovie.vote_count}} votes)</span></p>

            <!-- wishlist button -->
            <div class="wishlist-area">
              <button
                class="wishlist-btn"
                (click)="toggleWishlist(selectedMovie)"
                type="button">
                {{ isInWishlist(selectedMovie.id) ? 'Remove from Wishlist' : 'Add to Wishlist' }}
              </button>
            </div>

            <p class="overview" *ngIf="selectedMovie.overview">{{selectedMovie.overview}}</p>
            <p *ngIf="selectedMovie.popularity"><strong>Popularity:</strong> {{selectedMovie.popularity}}</p>
            <div *ngIf="selectedMovie.genre_ids?.length">
              <strong>Genres IDs:</strong>
              <span class="genre" *ngFor="let g of selectedMovie.genre_ids">{{g}}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* grid / cards */
    .grid { display:grid; grid-template-columns: repeat(auto-fill,minmax(150px,1fr)); gap:1rem; }
    .card {
      padding:0;
      border-radius:10px;
      overflow:hidden;
      transition: transform .18s cubic-bezier(.2,.9,.2,1), box-shadow .18s ease;
    }
    .card:hover { transform: translateY(-8px) scale(1.02); box-shadow: 0 18px 48px rgba(0,0,0,0.7); }
    .card img { width:100%; height:auto; display:block; border-radius:6px; }
    .card h3 { padding:.55rem .5rem 0 .5rem; font-size:1rem; margin:0; color:var(--text); }
    .card .date { padding:.25rem .5rem .6rem .5rem; color:var(--muted); font-size:.85rem; }

    /* modal backdrop */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 1rem;
    }

    .modal-content {
      background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(0,0,0,0.12));
      border-radius: 12px;
      color: var(--text);
      max-width: 920px;
    }

    .close {
      position: absolute;
      top: 8px;
      right: 10px;
      background: transparent;
      border: none;
      color: var(--text);
      font-size: 1.6rem;
      cursor: pointer;
    }

    .modal-body {
      display: flex;
      gap: 1rem;
      padding: 1.25rem;
    }

    .modal-body .left {
      flex: 0 0 320px;
      max-width: 320px;
    }

    .modal-body .left img {
      border-radius: 8px;
      box-shadow: 0 8px 30px rgba(0,0,0,0.6);
    }

    .modal-body .right {
      flex: 1 1 auto;
      overflow: auto;
    }

    .modal-body h2 { color:var(--accent); margin-bottom:.25rem; }
    .muted { color: var(--muted, #bdbdbd); }
    .overview { color: rgba(255,255,255,0.92); }

    /* wishlist button uses accent style */
    .wishlist-btn { composes: btn-accent; }
    /* fallback if composes not supported */
    .wishlist-btn { background: linear-gradient(90deg,var(--accent), #ffc700); color:#000; padding:.5rem .8rem; border-radius:8px; border:none; font-weight:700; cursor:pointer; }

    /* responsive: stack on small screens */
    @media (max-width: 700px) {
      .modal-body { flex-direction: column; }
      .modal-body .left { max-width: 100%; flex: 0 0 auto; }
    }

    /* prevent body scroll when modal open (class toggled from TS) */
    body.modal-open { overflow: hidden; }
  `]
})
export class MovieListComponent implements OnInit {
  movies: Movie[] = [];
  selectedMovie: Movie | null = null;

  // wishlist stored as array and id set for quick checks
  wishlist: Movie[] = [];
  private wishlistIds = new Set<number>();

  constructor(private movieService: MovieService) {}

  ngOnInit() {
    this.loadNowPlaying();
    this.loadWishlist();
  }

  loadNowPlaying() {
    this.movieService.getMovieList().subscribe(res => {
      this.movies = res.results || [];
    });
  }

  searchMovieByTitle(title: string) {
    if (!title) {
      this.loadNowPlaying();
      return;
    }
    this.movieService.getMovieByTitle(title).subscribe(res => {
      this.movies = res.results || [];
    });
  }

  openModal(m: Movie) {
    // fetch full details before showing modal
    this.movieService.getMovieById(m.id).subscribe({
      next: movie => {
        this.selectedMovie = movie;
        document.body.classList.add('modal-open');
      },
      error: () => {
        // fallback: show the basic movie if detail fetch fails
        this.selectedMovie = m;
        document.body.classList.add('modal-open');
      }
    });
  }

  closeModal() {
    this.selectedMovie = null;
    document.body.classList.remove('modal-open');
  }

  // wishlist methods (local)
  private loadWishlist() {
    try {
      const raw = localStorage.getItem('wishlist');
      if (raw) {
        this.wishlist = JSON.parse(raw) as Movie[];
        this.wishlistIds = new Set(this.wishlist.map(x => x.id));
      } else {
        this.wishlist = [];
        this.wishlistIds = new Set();
      }
    } catch {
      this.wishlist = [];
      this.wishlistIds = new Set();
    }
  }

  private saveWishlist() {
    try {
      localStorage.setItem('wishlist', JSON.stringify(this.wishlist));
    } catch {
      // ignore storage errors
    }
  }

  isInWishlist(id: number | undefined): boolean {
    if (!id) return false;
    return this.wishlistIds.has(id);
  }

  addToWishlist(movie: Movie) {
    if (!this.isInWishlist(movie.id)) {
      this.wishlist.push(movie);
      this.wishlistIds.add(movie.id);
      this.saveWishlist();
    }
  }

  removeFromWishlist(id: number) {
    if (this.isInWishlist(id)) {
      this.wishlist = this.wishlist.filter(m => m.id !== id);
      this.wishlistIds.delete(id);
      this.saveWishlist();
    }
  }

  toggleWishlist(movie: Movie | null) {
    if (!movie) return;
    if (this.isInWishlist(movie.id)) {
      this.removeFromWishlist(movie.id);
    } else {
      this.addToWishlist(movie);
    }
  }
}
