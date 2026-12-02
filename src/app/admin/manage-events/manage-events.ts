import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../../services/api';
import { EventItem } from '../../models/event.model';
import { EventService } from '../../services/event.service';

@Component({
  selector: 'app-manage-events',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './manage-events.html',
  styleUrl: './manage-events.css',
})
export class ManageEvents implements OnInit {
  private eventService = inject(EventService);
  private api = inject(Api);

  readonly events = this.eventService.events;
  readonly loading = this.eventService.loading;
  readonly categories = [
    'Diwali Pahat',
    'Corporate',
    'Composing',
    'Recording',
    'College Fest',
    'Rock Night',
  ];

  event_name = '';
  category = 'Corporate';
  event_date = '';
  description = '';

  photoFile: File | null = null;
  readonly previewUrl = signal('');
  readonly previewIsVideo = signal(false);

  readonly uploading = signal(false);
  readonly uploadProgress = signal(0);
  readonly statusMessage = signal('');
  readonly errorMessage = signal('');

  readonly editingEvent = signal<EventItem | null>(null);
  editName = '';
  editCategory = 'Corporate';
  editDate = '';
  editDescription = '';
  editPhotoFile: File | null = null;
  readonly editPreviewUrl = signal('');
  readonly editPreviewIsVideo = signal(false);

  ngOnInit() {
    void this.eventService.loadEvents();
  }

  private isVideoFile(file: File | null): boolean {
    if (!file) return false;
    return file.type.startsWith('video/') || /\.(mp4|webm|ogg|mov|m4v)$/i.test(file.name);
  }

  isVideoUrl(url?: string): boolean {
    if (!url) return false;
    return /\.(mp4|webm|ogg|mov|m4v)(\?.*)?$/i.test(url);
  }

  onPhotoSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.photoFile = file;
    this.previewIsVideo.set(this.isVideoFile(file));
    this.previewUrl.set(file ? URL.createObjectURL(file) : '');
  }

  onEditPhotoSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.editPhotoFile = file;
    this.editPreviewIsVideo.set(this.isVideoFile(file));
    this.editPreviewUrl.set(file ? URL.createObjectURL(file) : '');
  }

  async onAddEvent() {
    this.errorMessage.set('');
    this.statusMessage.set('');

    if (!this.event_name.trim() || !this.event_date.trim()) {
      this.errorMessage.set('Please enter event name and event date.');
      return;
    }
    if (!this.photoFile) {
      this.errorMessage.set('Please select an event image.');
      return;
    }

    this.uploading.set(true);
    this.uploadProgress.set(0);

    try {
      await this.eventService.addEvent(
        this.photoFile,
        {
          name: this.event_name.trim(),
          date: this.event_date.trim(),
          category: this.category,
          description: this.description.trim(),
        },
        (pct) => this.uploadProgress.set(pct)
      );

      this.statusMessage.set('Past event created successfully!');
      this.event_name = '';
      this.event_date = '';
      this.description = '';
      this.photoFile = null;
      this.previewUrl.set('');
    } catch (err: unknown) {
      this.errorMessage.set(
        err instanceof Error ? err.message : 'Failed to create past event.'
      );
    } finally {
      this.uploading.set(false);
    }
  }

  startEdit(ev: EventItem) {
    this.editingEvent.set(ev);
    this.editName = ev.name;
    this.editCategory = ev.category;
    this.editDate = ev.date;
    this.editDescription = ev.description;
    this.editPhotoFile = null;
    this.editPreviewUrl.set(ev.imageUrl);
    this.editPreviewIsVideo.set(this.isVideoUrl(ev.imageUrl));

    const numericId = Number(ev.id);
    if (Number.isFinite(numericId)) {
      this.api.getSinglePastEvent(numericId).subscribe({
        next: (res) => {
          const item = res?.data ?? res;
          if (!item || this.editingEvent()?.id !== ev.id) {
            return;
          }
          this.editName = String(item?.event_name ?? item?.name ?? ev.name);
          this.editCategory = String(item?.category ?? ev.category);
          this.editDate = String(item?.event_date ?? item?.date ?? ev.date);
          this.editDescription = String(item?.description ?? ev.description ?? '');
          const mediaUrl = String(item?.event_image ?? item?.image ?? item?.imageUrl ?? ev.imageUrl);
          this.editPreviewUrl.set(mediaUrl);
          this.editPreviewIsVideo.set(this.isVideoUrl(mediaUrl));
        },
        error: () => {
          // Keep prefilled values if single-event fetch fails
        },
      });
    }
  }

  cancelEdit() {
    this.editingEvent.set(null);
    this.editPhotoFile = null;
    this.editPreviewUrl.set('');
    this.editPreviewIsVideo.set(false);
  }

  async saveEdit() {
    const target = this.editingEvent();
    if (!target || !this.editName.trim() || !this.editDate.trim()) return;

    this.errorMessage.set('');
    this.statusMessage.set('');

    try {
      await this.eventService.updateEvent(
        target.id,
        {
          name: this.editName.trim(),
          date: this.editDate.trim(),
          category: this.editCategory,
          description: this.editDescription.trim(),
        },
        this.editPhotoFile
      );
      this.statusMessage.set('Past event updated successfully!');
      this.cancelEdit();
    } catch (err: unknown) {
      this.errorMessage.set(
        err instanceof Error ? err.message : 'Failed to update event.'
      );
    }
  }

  async deleteEvent(ev: EventItem) {
    this.errorMessage.set('');
    this.statusMessage.set('');

    try {
      await this.eventService.deleteEvent(ev);
      this.statusMessage.set('Past event deleted.');
    } catch (err: unknown) {
      this.errorMessage.set(
        err instanceof Error ? err.message : 'Failed to delete event.'
      );
    }
  }
}
