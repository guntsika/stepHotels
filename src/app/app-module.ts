import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { Home } from './home/home';
import { HttpClient, HttpClientModule, provideHttpClient } from '@angular/common/http';
import { Rooms } from './rooms/rooms';
import { Hotels } from './hotels/hotels';
import { BookedRooms } from './booked-rooms/booked-rooms';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { Register } from './register/register';
import { LogIn } from './log-in/log-in';
import { Roompage } from './roompage/roompage';

@NgModule({
  declarations: [App, Header, Footer, Home, Rooms, Hotels, BookedRooms, Register, LogIn, Roompage],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    HttpClientModule,
  ],
  providers: [provideBrowserGlobalErrorListeners(), provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}
