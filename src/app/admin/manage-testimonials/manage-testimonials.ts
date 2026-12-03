import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../../services/api';

export interface AdminTestimonial {
  id: number;
  name: string;
  feedback: string;
  videoUrl?: string;
  createdAt: string;
}

@Component({
  selector: 'app-manage-testimonials',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './manage-testimonials.html',
  styleUrl: './manage-testimonials.css',
})
export class ManageTestimonials implements OnInit {
  private readonly api = inject(Api);

  readonly testimonials = signal<AdminTestimonial[]>([]);
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly statusMessage = signal('');
  readonly errorMessage = signal('');

  name = '';
  feedback = '';
  selectedVideoFile: File | null = null;
  readonly videoPreviewUrl = signal('');

  readonly editingTestimonial = signal<AdminTestimonial | null>(null);
  editName = '';
  editFeedback = '';
  editVideoFile: File | null = null;
  readonly editVideoPreviewUrl = signal('');

  ngOnInit() {
    this.loadTestimonials();
  }

  private formatDate(rawDate?: string): string {
    if (!rawDate) {
      return 'Recent';
    }
    const parsed = new Date(rawDate);
    if (Number.isNaN(parsed.getTime())) {
      return rawDate;
    }
    return parsed.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }

  private mapItem(item: any): AdminTestimonial {
    return {
      id: Number(item?.id ?? 0),
      name: String(item?.name ?? item?.clientName ?? item?.client_name ?? 'Guest'),
      feedback: String(item?.feedback ?? item?.message ?? item?.comment ?? ''),
      videoUrl: item?.video ?? item?.videoUrl ?? undefined,
      createdAt: this.formatDate(item?.created_at ?? item?.date),
    };
  }

  onVideoSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.selectedVideoFile = file;
    this.videoPreviewUrl.set(file ? URL.createObjectURL(file) : '');
  }

  onEditVideoSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.editVideoFile = file;
    this.editVideoPreviewUrl.set(file ? URL.createObjectURL(file) : '');
  }

  loadTestimonials() {
    this.loading.set(true);
    this.errorMessage.set('');

    this.api.getAllFeedback().subscribe({
      next: (res) => {
        const list = Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : [];
        const mapped = list
          .map((item: any) => this.mapItem(item))
          .filter((item: AdminTestimonial) => item.id > 0)
          .sort((a: AdminTestimonial, b: AdminTestimonial) => b.id - a.id);
        this.testimonials.set(mapped);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMessage.set(
          err?.error?.data?.detail ||
            err?.error?.message ||
            'Failed to load testimonials.'
        );
      },
    });
  }

  onAddTestimonial() {
    this.errorMessage.set('');
    this.statusMessage.set('');

    const trimmedName = this.name.trim();
    const trimmedFeedback = this.feedback.trim();
    if (!trimmedName || !trimmedFeedback) {
      this.errorMessage.set('Please enter both customer name and feedback.');
      return;
    }

    this.saving.set(true);
    const formData = new FormData();
    formData.append('name', trimmedName);
    formData.append('feedback', trimmedFeedback);
    if (this.selectedVideoFile) {
      formData.append('video', this.selectedVideoFile);
    }

    this.api.createNewFeedback(formData).subscribe({
      next: (res) => {
        const created = this.mapItem({
          ...(res?.data ?? res),
          name: (res?.data ?? res)?.name ?? trimmedName,
          feedback: (res?.data ?? res)?.feedback ?? trimmedFeedback,
        });
        this.testimonials.update((items) => [created, ...items]);
        this.name = '';
        this.feedback = '';
        this.selectedVideoFile = null;
        this.videoPreviewUrl.set('');
        this.saving.set(false);
        this.statusMessage.set('Testimonial added successfully!');
      },
      error: (err) => {
        this.saving.set(false);
        this.errorMessage.set(
          err?.error?.data?.detail ||
            err?.error?.message ||
            'Failed to add testimonial.'
        );
      },
    });
  }

  startEdit(item: AdminTestimonial) {
    this.errorMessage.set('');
    this.statusMessage.set('');
    this.editingTestimonial.set(item);
    this.editName = item.name;
    this.editFeedback = item.feedback;
    this.editVideoFile = null;
    this.editVideoPreviewUrl.set(item.videoUrl ?? '');

    this.api.getFeedbackById(item.id).subscribe({
      next: (res) => {
        const fetched = res?.data ?? res;
        if (fetched && this.editingTestimonial()?.id === item.id) {
          this.editName = String(
            fetched?.name ?? fetched?.clientName ?? fetched?.client_name ?? item.name
          );
          this.editFeedback = String(
            fetched?.feedback ?? fetched?.message ?? fetched?.comment ?? item.feedback
          );
          if (!this.editVideoFile) {
            this.editVideoPreviewUrl.set(String(fetched?.video ?? fetched?.videoUrl ?? item.videoUrl ?? ''));
          }
        }
      },
      error: () => {
        // Keep prefilled card values if single-item fetch fails
      },
    });
  }

  cancelEdit() {
    this.editingTestimonial.set(null);
    this.editVideoFile = null;
    this.editVideoPreviewUrl.set('');
  }

  saveEdit() {
    const current = this.editingTestimonial();
    if (!current) {
      return;
    }

    const trimmedName = this.editName.trim();
    const trimmedFeedback = this.editFeedback.trim();
    if (!trimmedName || !trimmedFeedback) {
      this.errorMessage.set('Name and feedback cannot be empty.');
      return;
    }

    this.saving.set(true);
    this.errorMessage.set('');
    this.statusMessage.set('');

    const formData = new FormData();
    formData.append('name', trimmedName);
    formData.append('feedback', trimmedFeedback);
    if (this.editVideoFile) {
      formData.append('video', this.editVideoFile);
    }

    this.api
      .updateFeedback(current.id, formData)
      .subscribe({
        next: (res) => {
          const updatedRaw = res?.data ?? res;
          const updated = this.mapItem({
            id: current.id,
            ...updatedRaw,
            name: updatedRaw?.name ?? trimmedName,
            feedback: updatedRaw?.feedback ?? trimmedFeedback,
            created_at: updatedRaw?.created_at ?? current.createdAt,
          });
          this.testimonials.update((items) =>
            items.map((item) => (item.id === current.id ? updated : item))
          );
          this.saving.set(false);
          this.editingTestimonial.set(null);
          this.statusMessage.set('Testimonial updated successfully!');
        },
        error: (err) => {
          this.saving.set(false);
          this.errorMessage.set(
            err?.error?.data?.detail ||
              err?.error?.message ||
              'Failed to update testimonial.'
          );
        },
      });
  }

  deleteTestimonial(item: AdminTestimonial) {
    this.errorMessage.set('');
    this.statusMessage.set('');

    this.api.deleteFeedback(item.id).subscribe({
      next: () => {
        this.testimonials.update((items) => items.filter((t) => t.id !== item.id));
        this.statusMessage.set('Testimonial deleted successfully.');
      },
      error: (err) => {
        this.errorMessage.set(
          err?.error?.data?.detail ||
            err?.error?.message ||
            'Failed to delete testimonial.'
        );
      },
    });
  }
}
