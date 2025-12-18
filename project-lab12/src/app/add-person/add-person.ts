import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Person } from '../person';
import { PersonApiService } from '../person-api.service';

@Component({
  selector: 'app-add-person',
  imports: [FormsModule],
  templateUrl: './add-person.html',
  styleUrl: './add-person.css'
})
export class AddPerson {

  person: Person = {
    address: {}
  };

  constructor(
    private api: PersonApiService,
    private router: Router
  ) {}

  save(): void {
    this.api.add(this.person).subscribe({
      next: () => this.router.navigate(['/list']),
      error: () => alert('Błąd zapisu danych')
    });
  }
}
