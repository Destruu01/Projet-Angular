import { Injectable, computed, signal } from '@angular/core';
import { Conference } from '../Model/conference';

@Injectable({
  providedIn: 'root',
})
export class Confservice {
  private readonly _conferences = signal<Conference[]>([
    {
      id: 1,
      title: 'Angular 21 Conference',
      description: 'Les nouveautés d’Angular 21.',
      date: new Date('2027-11-15'),
      place: 'Tunis',
      maxParticipants: 100,
      nbParticipants: 75,
    },
    {
      id: 2,
      title: 'Signals Workshop',
      description: 'Atelier pratique sur les signals.',
      date: new Date('2027-11-30'),
      place: 'Ariana',
      maxParticipants: 50,
      nbParticipants: 44,
    },
    {
      id: 3,
      title: 'Web Conference',
      description: 'Les tendances du développement web.',
      date: new Date('2027-11-20'),
      place: 'Sousse',
      maxParticipants: 80,
      nbParticipants: 80,
    },
  ]);

  // Lecture seule pour les composants
  conferences = this._conferences.asReadonly();

  // Nombre de conférences (utilisé par le badge de la navbar)
  size = computed(() => this._conferences().length);

  register(id: number): void {
    this._conferences.update(list =>
      list.map(c =>
        c.id === id && c.nbParticipants < c.maxParticipants
          ? { ...c, nbParticipants: c.nbParticipants + 1 }
          : c
      )
    );
  }
}