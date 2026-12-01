import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../Model/conference';
import { ConferenceDetails } from '../conference-details/conference-details';
import { Confservice } from '../../Services/confservice';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, DatePipe, UpperCasePipe, ConferenceDetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  private service = inject(Confservice);

  search = signal('');

  // Instantané de la conférence cliquée : le détail ne bouge pas
  // quand la liste est mise à jour après une inscription.
  selected = signal<Conference | null>(null);

  conferences = this.service.conferences;

  filteredConferences = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.conferences().filter(c => c.title.toLowerCase().includes(term));
  });

  select(c: Conference): void {
    this.selected.set(c);
  }

  register(id: number): void {
    this.service.register(id);
  }
}