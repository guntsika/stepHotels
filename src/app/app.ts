import { Component, signal } from '@angular/core';
import { trigger, transition, query, style, animate, group } from '@angular/animations';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss',
  animations: [
    trigger('routeAnimation', [
      transition('* <=> *', [
        query(':enter, :leave', style({ position: 'fixed', width: '100%' }), { optional: true }),
        group([
          query(
            ':enter',
            [
              style({ scale: 0 }),
              animate('0.5s ease-in-out', style({ scale: 1 })),
            ],
            { optional: true }
          ),
          query(
            ':leave',
            [
              style({ scale:1 }),
              animate('0.5s ease-in-out', style({ scale: 0 })),
            ],
            { optional: true }
          ),
        ]),
      ]),
    ]),
  ],
})
export class App {
  protected readonly title = signal('angularFinal');
}
