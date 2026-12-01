import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BandService } from '../services/band.service';
import { EventService } from '../services/event.service';
import { PastEvent } from '../models/band.models';

@Component({
  selector: 'app-past-events',
  imports: [FormsModule],
  templateUrl: './past-event.html',
  styleUrl: './past-event.css',
})
export class PastEvents {
  private bandService = inject(BandService);
  private eventService = inject(EventService);

  readonly allEvents = computed<PastEvent[]>(() => {
    const cloudEvents: PastEvent[] = this.eventService.events().map((e) => ({
      id: `fs-event-${e.id}`,
      name: e.name,
      category: e.category,
      date: e.date,
      location: e.location ?? 'Pune',
      image: e.imageUrl,
      description: e.description,
      highlights: e.highlights,
    }));

    return [...cloudEvents, ...this.bandService.events()];
  });
  readonly selectedCategory = signal<string>('All');
  readonly searchQuery = signal<string>('');
  readonly activeModalEvent = signal<PastEvent | null>(null);

  readonly categories = [
    'All',
    'Diwali Pahat',
    'Diwali Celebration',
    'Corporate',
    'Composing',
    'Recording',
    'College Fest',
    'Rock Night',
  ];

  readonly filteredEvents = computed(() => {
    const category = this.selectedCategory();
    const query = this.searchQuery().toLowerCase().trim();
    const list = this.allEvents();

    return list.filter((event) => {
      const matchesCategory = category === 'All' || event.category === category;
      const matchesQuery =
        !query ||
        event.name.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query) ||
        event.category.toLowerCase().includes(query) ||
        (event.description && event.description.toLowerCase().includes(query));

      return matchesCategory && matchesQuery;
    });
  });

  setCategory(category: string) {
    this.selectedCategory.set(category);
  }

  clearSearch() {
    this.searchQuery.set('');
  }

  openEventDetails(event: PastEvent) {
    this.activeModalEvent.set(event);
  }

  closeModal() {
    this.activeModalEvent.set(null);
  }
}
