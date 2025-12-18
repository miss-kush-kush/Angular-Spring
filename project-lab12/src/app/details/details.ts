import { Component, OnInit } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { Person } from '../person';
import { PersonApiService } from '../person-api.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {

  person?: Person;
  editMode = false;

  private originalPerson?: Person;

  constructor(
    private route: ActivatedRoute,
    private api: PersonApiService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.api.getById(id).subscribe({
      next: data => {
        this.person = data;
        this.originalPerson = structuredClone(data);
      },
      error: () => alert('Nie znaleziono osoby')
    });
  }

  enableEdit(): void {
    this.editMode = true;
  }

  cancelEdit(): void {
    this.person = structuredClone(this.originalPerson!);
    this.editMode = false;
  }

  save(): void {
    if (!this.person?.id) return;

    this.api.update(this.person.id, this.person).subscribe({
      next: updated => {
        this.person = updated;
        this.originalPerson = structuredClone(updated);
        this.editMode = false;
        alert('Zapisano zmiany');
      },
      error: () => alert('Błąd zapisu')
    });
  }
}
