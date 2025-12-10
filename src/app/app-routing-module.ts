import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Rooms } from './rooms/rooms';
import { Hotels } from './hotels/hotels';
import { BookedRooms } from './booked-rooms/booked-rooms';
import { Register } from './register/register';
import { LogIn } from './log-in/log-in';
import { Roompage } from './roompage/roompage';

const routes: Routes = [
  { path: '', component: Home, 
    children:[
      {path:'',component: Rooms}
    ]
  },
  { path: 'Rooms', component: Rooms },
  { path: 'Hotels/Rooms', component: Rooms },
  { path: 'Hotels', component: Hotels },
  { path: 'BookedRooms', component: BookedRooms },
  { path: 'Register', component: Register },
  { path: 'Login', component: LogIn },
  {path: 'roompage', component:Roompage}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
