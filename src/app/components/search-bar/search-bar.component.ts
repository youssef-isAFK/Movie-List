import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="search">
      <input type="text" [(ngModel)]="title" (input)="onInput()" placeholder="Search movie by title..." />
    </div>
  `,
  styles: [`
    .search { margin-bottom:1rem; }
    input { width:100%; padding:0.5rem; border:1px solid #ccc; border-radius:4px; }
  `]
})
export class SearchBarComponent {
  title = '';
  @Output() search = new EventEmitter<string>();
  onInput() { this.search.emit(this.title.trim()); }
}
