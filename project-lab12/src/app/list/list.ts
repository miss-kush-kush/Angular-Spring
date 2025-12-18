import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Person } from '../person';
import { PersonApiService } from '../person-api.service';

@Component({
  selector: 'app-list',
  imports: [RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit {

  people: Person[] = [];

  constructor(private api: PersonApiService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.api.getAll().subscribe({
      next: data => this.people = data,
      error: () => alert('Błąd pobierania danych')
    });
  }

   delete(person: Person): void {
    if (!person.id) return;

    if (confirm('Are you sure?')) {
      this.api.delete(person.id).subscribe({
        next: () => this.load(),
        error: () => alert('Błąd usuwania')
      });
    }
  }
}
