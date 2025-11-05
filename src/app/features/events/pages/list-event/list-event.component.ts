import { Component } from '@angular/core';
import { Event as MyEvent } from '../../../../models/event';
import { Router } from '@angular/router';
import { EventService } from '../../services/event.service';

@Component({
  selector: 'app-list-event',
  templateUrl: './list-event.component.html',
  styleUrls: ['./list-event.component.css']
})
export class ListEventComponent {
  searchTerm: string = '';
  Elist: MyEvent[] = [];
  constructor(private R: Router, private eventService: EventService) {
    this.Elist = this.eventService.getEvents();
  }
  incrementLike(event: MyEvent) {
    event.nbLikes++;
  }
  isExpired(event: MyEvent): boolean {
    const today = new Date();
    return event.date < today;
  }
  showDetails(event: MyEvent) {
    // Navigate to the event detail route: /events/:id
    this.R.navigate(['/events', event.id]);
  }
  proposeEvent() {
    // Navigate to a create event page if present. If the route is not defined,
    // this will be a no-op or trigger your routing fallback. Replace the
    // path below with the actual create-route if different.
    this.R.navigate(['/events', 'create']).catch(err => {
      // Fallback: currently show a placeholder alert if navigation fails
      console.warn('Navigation to create event failed', err);
      alert('Page de création d\'événement non configurée.');
    });
  }
}
