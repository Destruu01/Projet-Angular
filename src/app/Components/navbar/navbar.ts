import { Component, inject, signal } from '@angular/core';
import { Confservice } from '../../Services/confservice';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private service = inject(Confservice);

  size = this.service.size;

  links = signal([
    { name: 'Accueil', path: '/home' },
    { name: 'Profil', path: 'profile' },
    { name: 'Conferences', path: 'confList' },
    { name: 'Details', path: '/details' },
    { name: 'Amis', path: 'friends' },
    { name: 'Notifications', path: 'notif' },
  ]);
}