import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Event as MyEvent } from '../../../../models/event';
import { EventService } from '../../data-access/event.service';


@Component({
  selector: 'app-event-detail',
  templateUrl: './event-detail.component.html',
  styleUrls: ['./event-detail.component.css']
})
export class EventDetailComponent implements OnInit {
  event?: MyEvent;

  constructor(private route: ActivatedRoute, private eventService: EventService) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? +idParam : null;
    if (id !== null) {
      this.event = this.eventService.getById(id);
    }
  }
}
