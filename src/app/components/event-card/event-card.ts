
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe, CurrencyPipe, UpperCasePipe } from '@angular/common';
import { Event } from '../../models/event.model';

@Component({
  selector: 'app-event-card',
  standalone: true,
  imports: [DatePipe, CurrencyPipe, UpperCasePipe, RouterLink],
  templateUrl: './event-card.html',
  styleUrl: './event-card.css'
})
export class EventCard {

  // Receive an event from the parent
  event = input.required<Event>();

  // Receive the favorite status from the parent
  isFavorite = input<boolean>(false);

  // Notify the parent when the favorite button is clicked
  favoriteToggle = output<number>();

  toggleFavorite() {
    this.favoriteToggle.emit(this.event().id);
  }
}
