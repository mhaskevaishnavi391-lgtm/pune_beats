import { Injectable, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environments';
import { EventItem } from '../models/event.model';
import { Api } from './api';

@Injectable({
  providedIn: 'root',
})
export class EventService {
  private api = inject(Api);
  private readonly apiOrigin = new URL(environment.apiBaseUrl).origin;

  readonly events = signal<EventItem[]>([]);
  readonly loading = signal<boolean>(false);
  readonly error = signal<string>('');

  constructor() {
    void this.loadEvents();
  }

  async loadEvents(): Promise<void> {
    this.loading.set(true);
    this.error.set('');
    try {
      const res = await firstValueFrom(this.api.getAllPastEvents());
      const rawList = Array.isArray(res)
        ? res
        : Array.isArray(res?.data)
        ? res.data
        : Array.isArray(res?.events)
        ? res.events
        : [];
      this.events.set(rawList.map((item: any) => this.mapApiEvent(item)));
    } catch (err: unknown) {
      this.error.set(
        err instanceof Error ? err.message : 'Unable to load past events from API.'
      );
    } finally {
      this.loading.set(false);
    }
  }

  async addEvent(
    photoFile: File,
    meta: {
      name: string;
      date: string;
      category: string;
      description: string;
    },
    onProgress?: (percent: number) => void
  ): Promise<void> {
    const formData = new FormData();
    formData.append('event_name', meta.name);
    formData.append('category', meta.category);
    formData.append('event_date', meta.date);
    formData.append('description', meta.description);
    formData.append('image', photoFile);

    onProgress?.(40);
    await firstValueFrom(this.api.createPastEvent(formData));
    onProgress?.(100);
    await this.loadEvents();
  }

  async updateEvent(
    id: string,
    updates: {
      name: string;
      date: string;
      category: string;
      description: string;
    },
    photoFile?: File | null
  ): Promise<void> {
    const numericId = Number(id);
    if (Number.isNaN(numericId)) {
      throw new Error('Invalid event ID.');
    }

    const formData = new FormData();
    formData.append('event_name', updates.name);
    formData.append('category', updates.category);
    formData.append('event_date', updates.date);
    formData.append('description', updates.description);
    if (photoFile) {
      formData.append('image', photoFile);
    }

    await firstValueFrom(this.api.updatePastEvent(numericId, formData));
    await this.loadEvents();
  }

  async deleteEvent(event: EventItem): Promise<void> {
    const numericId = Number(event.id);
    if (Number.isNaN(numericId)) {
      throw new Error('Invalid event ID.');
    }

    await firstValueFrom(this.api.deletePastEvent(numericId));
    this.events.update((list) => list.filter((e) => e.id !== event.id));
  }

  private mapApiEvent(raw: any): EventItem {
    const rawImage = String(raw?.image_url ?? raw?.imageUrl ?? raw?.image ?? '');
    const imageUrl =
      rawImage && !rawImage.startsWith('http') && !rawImage.startsWith('data:')
        ? `${this.apiOrigin}/${rawImage.replace(/^\/+/, '')}`
        : rawImage;

    return {
      id: String(raw?.id ?? raw?.event_id ?? ''),
      name: String(raw?.event_name ?? raw?.name ?? ''),
      category: String(raw?.category ?? ''),
      date: String(raw?.event_date ?? raw?.date ?? ''),
      location: raw?.location ? String(raw.location) : undefined,
      description: String(raw?.description ?? ''),
      imageUrl,
      createdAt: raw?.created_at ? new Date(raw.created_at).getTime() : Date.now(),
    };
  }
}
