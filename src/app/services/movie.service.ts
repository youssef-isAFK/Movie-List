import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
// ensure this import points to the environment you created
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Movie } from '../models/movie';

@Injectable({ providedIn: 'root' })
export class MovieService {
  private http = inject(HttpClient);
  private apiKey = environment.apiKey;
  private base = 'https://api.themoviedb.org/3';

  // now returns the TMDB page object with results array
  getMovieList(): Observable<{ results: Movie[]; page?: number; total_results?: number; total_pages?: number }> {
    const url = `${this.base}/movie/now_playing?api_key=${this.apiKey}`;
    return this.http.get<{ results: Movie[]; page?: number; total_results?: number; total_pages?: number }>(url);
  }

  getMovieById(id: number): Observable<Movie> {
    const url = `${this.base}/movie/${id}?api_key=${this.apiKey}`;
    return this.http.get<Movie>(url);
  }

  // search returns same shape as list (results array)
  getMovieByTitle(title: string): Observable<{ results: Movie[]; page?: number; total_results?: number; total_pages?: number }> {
    const q = encodeURIComponent(title);
    const url = `${this.base}/search/movie?query=${q}&api_key=${this.apiKey}`;
    return this.http.get<{ results: Movie[]; page?: number; total_results?: number; total_pages?: number }>(url);
  }
}
