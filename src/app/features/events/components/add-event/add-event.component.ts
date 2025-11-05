import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { futurDateValidator } from '../../../../shared/validators/futur-date.validator';
import { Event as MyEvent } from '../../../../models/event';
import { EventService } from '../../services/event.service';

@Component({
  selector: 'app-add-event',
  templateUrl: './add-event.component.html',
  styleUrls: ['./add-event.component.css']
})
export class AddEventComponent implements OnInit {
  eventForm!: FormGroup;

  constructor(private fb: FormBuilder, private router: Router, private eventService: EventService) {}

  ngOnInit(): void {
    this.eventForm = this.fb.group({
      // titre: required, min 5 chars, letters only
      titre: ['', [Validators.required, Validators.minLength(5), Validators.pattern('^[A-Za-z]+$')]],
      // description: required, min 30 chars
      description: ['', [Validators.required, Validators.minLength(30)]],
      // date: required and at least 7 days in future
      date: ['', [Validators.required, futurDateValidator(7)]],
      lieu: ['', [Validators.required]],
      // price: accepts only digits and optional decimal point
      prix: [0, [Validators.required, Validators.pattern('^\\d+(\\.\\d+)?$')]],
      imageUrl: [''],
      // nbPlaces: integer, 0..100
      nbPlaces: [0, [Validators.required, Validators.pattern('^[0-9]+$'), Validators.max(100)]]
    });
  }

  onSubmit() {
    if (this.eventForm.invalid) {
      this.eventForm.markAllAsTouched();
      return;
    }

    const formValue = this.eventForm.value;

    const newEvent: MyEvent = {
      // Since no backend, set a temporary unique id (auto-increment simulated)
      id: Date.now(),
      titre: formValue.titre,
      description: formValue.description,
      date: new Date(formValue.date),
      lieu: formValue.lieu,
      prix: Number(formValue.prix),
      organisateurId: 1, // default as requested
      imageUrl: formValue.imageUrl || '',
      nbPlaces: Number(formValue.nbPlaces) || 0,
      nbLikes: 0 // default as requested
    };

    // Add the event to the in-memory service and navigate back
    this.eventService.addEvent(newEvent);
    console.log('Événement ajouté via EventService :', newEvent);
    alert('Événement créé : ' + newEvent.titre);
    this.router.navigate(['/events']).catch(() => {});
  }
}
