import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EventService } from '../services/event.service';
import { PastEvent } from '../models/band.models';

@Component({
  selector: 'app-past-events',
  imports: [FormsModule],
  templateUrl: './past-event.html',
  styleUrl: './past-event.css',
})
export class PastEvents implements OnInit {
  private eventService = inject(EventService);

  ngOnInit() {
    void this.eventService.loadEvents();
  }

  private isVideoUrl(url?: string): boolean {
    if (!url) return false;
    return /\.(mp4|webm|ogg|mov|m4v)(\?.*)?$/i.test(url);
  }

  readonly allEvents = computed<PastEvent[]>(() => {
    return this.eventService.events().map((e) => {
      const isVideo = this.isVideoUrl(e.imageUrl);
      return {
        id: `fs-event-${e.id}`,
        name: e.name,
        category: e.category,
        date: e.date,
        location: e.location ?? 'Pune',
        image: isVideo ? '' : e.imageUrl,
        videoUrl: isVideo ? e.imageUrl : undefined,
        description: e.description,
        highlights: e.highlights,
      };
    });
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
