
import { Component, signal, computed } from '@angular/core';
import { EventCard } from '../event-card/event-card';
import { Event } from '../../models/event.model';
import { EVENTS } from '../../data/events';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css'
})
export class EventList {

  // All available events
  events = signal<Event[]>(EVENTS);

  // IDs of favorite events
  favorites = signal<number[]>([]);

  // Calculate the number of favorites
  favoriteCount = computed(() => this.favorites().length);

  // Available categories
  categories = [
    'All',
    'Workshop',
    'Talk',
    'Sport',
    'Meetup',
    'Competition'
  ];

  // Currently selected category
  selectedCategory = signal('All');

  // Automatically filter events
  filteredEvents = computed(() => {

    const category = this.selectedCategory();

    if (category === 'All') {
      return this.events();
    }

    return this.events().filter(
      event => event.category === category
    );

  });

  // Check whether an event is a favorite
  isFavorite(eventId: number): boolean {
    return this.favorites().includes(eventId);
  }

  // Add or remove an event from favorites
  toggleFavorite(eventId: number) {

    this.favorites.update(currentFavorites => {

      if (currentFavorites.includes(eventId)) {
        return currentFavorites.filter(id => id !== eventId);
      }

      return [...currentFavorites, eventId];

    });

  }

}
