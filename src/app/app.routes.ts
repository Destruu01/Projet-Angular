import { Routes } from '@angular/router';
import { ConferenceList } from './Components/conference-list/conference-list';
import { Notifications } from './Components/notifications/notifications';
import { Profile } from './Components/profile/profile';
import { Friends } from './Components/friends/friends';
import { Errorpage } from './Components/errorpage/errorpage';

export const routes: Routes = [
    {path: '', redirectTo: 'confList', pathMatch: 'full'},
    {path: 'confList', component:ConferenceList},
    {path: 'notif', component: Notifications},
    {path: 'profile', component: Profile},
    {path: 'friends', component: Friends},
    {path: '**', component: Errorpage},

];