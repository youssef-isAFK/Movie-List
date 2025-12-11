import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { Movie } from '../../models/movie';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="movie; else loading">
      <h2>{{movie.title}}</h2>
      <img *ngIf="movie.poster_path" [src]="'https://image.tmdb.org/t/p/w300'+movie.poster_path" alt="{{movie.title}}">
      <p><strong>Release:</strong> {{movie.release_date}}</p>
      <p><strong>Rating:</strong> {{movie.vote_average}}</p>
      <p>{{movie.overview}}</p>
    </div>
    <ng-template #loading><p>Loading...</p></ng-template>
  `,
  styles: [`
    img { max-width:300px; display:block; margin:1rem 0; }
  `]
})
export class MovieDetailComponent implements OnInit {
  movie: Movie | null = null;

  constructor(private route: ActivatedRoute, private movieService: MovieService) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.movieService.getMovieById(id).subscribe(m => this.movie = m);
    }
  }
}
