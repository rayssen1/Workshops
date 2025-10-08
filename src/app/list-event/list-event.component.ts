import { Component } from '@angular/core';
import { Event as MyEvent } from '../models/event';

@Component({
  selector: 'app-list-event',
  templateUrl: './list-event.component.html',
  styleUrls: ['./list-event.component.css']
})
export class ListEventComponent {
  searchTerm: string = '';
  // Liste statique d'événements
  Elist: MyEvent[] = [
    {id:1,titre:"Concert de Rock",description:"Un concert de rock avec des groupes locaux.",date:new Date("2023-11-15"),lieu:"Salle des Fêtes",prix:30,organisateurId:1,imageUrl:"resources/images/concert.jpg",nbPlaces:100,nbLikes:45},
    {id:2,titre:"Exposition d'Art",description:"Une exposition d'art contemporain.",date:new Date("2025-12-01"),lieu:"Galerie d'Art",prix:15,organisateurId:2,imageUrl:"resources/images/expo.jpg",nbPlaces:50,nbLikes:30},
    {id:3,titre:"Atelier de Cuisine",description:"Apprenez à cuisiner des plats italiens.",date:new Date("2023-11-20"),lieu:"Centre Culinaire",prix:50,organisateurId:3,imageUrl:"resources/images/cuisine.jpg",nbPlaces:20,nbLikes:10}
  ];

  incrementLike(event: MyEvent) {
    event.nbLikes++;
  }
  isExpired(event: MyEvent): boolean {
    const today = new Date();
    return event.date < today;
  }
}
