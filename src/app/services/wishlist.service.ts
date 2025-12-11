import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Movie } from '../models/movie';

const STORAGE_KEY = 'wishlist';

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private subject = new BehaviorSubject<Movie[]>(this.loadFromStorage());

  get wishlist$(): Observable<Movie[]> {
    return this.subject.asObservable();
  }

  get value(): Movie[] {
    return this.subject.value;
  }

  add(movie: Movie) {
    if (!movie || this.isIn(movie.id)) return;
    const updated = [...this.value, movie];
    this.update(updated);
  }

  remove(id: number) {
    if (!this.isIn(id)) return;
    const updated = this.value.filter(m => m.id !== id);
    this.update(updated);
  }

  toggle(movie: Movie) {
    if (!movie) return;
    this.isIn(movie.id) ? this.remove(movie.id) : this.add(movie);
  }

  isIn(id?: number): boolean {
    if (!id) return false;
    return this.value.some(m => m.id === id);
  }

  private update(list: Movie[]) {
    this.subject.next(list);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // ignore storage errors
    }
  }

  private loadFromStorage(): Movie[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Movie[]) : [];
    } catch {
      return [];
    }
  }
}
