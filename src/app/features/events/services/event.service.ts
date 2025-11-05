import { Injectable } from '@angular/core';
import { Event as MyEvent } from '../../../models/event';

@Injectable({ providedIn: 'root' })
export class EventService {
  private events: MyEvent[] = [
    {id:1,titre:"Concert de Rock",description:"Un concert de rock avec des groupes locaux.",date:new Date("2023-11-15"),lieu:"Salle des Fêtes",prix:30,organisateurId:1,imageUrl:"resources/images/concert.jpg",nbPlaces:100,nbLikes:45},
    {id:2,titre:"Exposition d'Art",description:"Une exposition d'art contemporain.",date:new Date("2025-12-01"),lieu:"Galerie d'Art",prix:15,organisateurId:2,imageUrl:"resources/images/expo.jpg",nbPlaces:50,nbLikes:30},
    {id:3,titre:"Atelier de Cuisine",description:"Apprenez à cuisiner des plats italiens.",date:new Date("2023-11-20"),lieu:"Centre Culinaire",prix:50,organisateurId:3,imageUrl:"resources/images/cuisine.jpg",nbPlaces:20,nbLikes:10}
  ];

  private nextId: number;

  constructor() {
    const max = this.events.reduce((m, e) => e.id > m ? e.id : m, 0);
    this.nextId = max + 1;
  }

  getEvents(): MyEvent[] {
    return this.events;
  }

  addEvent(evt: Omit<MyEvent, 'id' | 'nbLikes' | 'organisateurId'> & Partial<MyEvent>) {
    const newEvent: MyEvent = {
      id: this.nextId++,
      titre: evt.titre || '',
      description: evt.description || '',
      date: evt.date instanceof Date ? evt.date : new Date(evt.date || ''),
      lieu: evt.lieu || '',
      prix: Number(evt.prix) || 0,
      organisateurId: evt.organisateurId ?? 1,
      imageUrl: evt.imageUrl || '',
      nbPlaces: Number(evt.nbPlaces) || 0,
      nbLikes: 0
    };
    // Add to start of array so it appears first in the list
    this.events.unshift(newEvent);
    return newEvent;
  }
}
