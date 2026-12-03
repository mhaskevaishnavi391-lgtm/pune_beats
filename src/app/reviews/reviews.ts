import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../services/api';

export interface ClientReview {
  id: string;
  apiId?: number;
  clientName: string;
  occasion: string;
  location: string;
  date: string;
  rating: number;
  message: string;
  screenshot?: string;
  videoUrl?: string;
  verified: boolean;
}

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './reviews.html',
  styleUrl: './reviews.css',
})
export class Reviews implements OnInit {
  private readonly api = inject(Api);

  readonly reviews = signal<ClientReview[]>([]);
  readonly activeScreenshot = signal<ClientReview | null>(null);
  readonly showForm = signal(false);
  readonly loading = signal(false);
  readonly submitting = signal(false);
  readonly errorMessage = signal('');
  readonly editingReviewId = signal<number | null>(null);

  newReview = {
    clientName: '',
    message: '',
  };
  selectedVideoFile: File | null = null;
  readonly videoPreviewUrl = signal('');

  ngOnInit() {
    this.loadFeedback();
  }

  private defaultReviews(): ClientReview[] {
    return [
      {
        id: 'r1',
        clientName: 'Vaishnavi Agarwal',
        occasion: "Parents' 10th Anniversary",
        location: 'Pune',
        date: '11 July 2026',
        rating: 5,
        message:
          "Thank you from the bottom of our hearts for making my parents' 10th anniversary so magical. Your voice, your guitar, and the way you connected with everyone made the evening feel so special. Seeing my parents smile, sing along, and enjoy every moment is a memory we'll always cherish.",
        screenshot: '/images/review1.jpg',
        verified: true,
      },
      {
        id: 'r2',
        clientName: 'Vicky Dhariwal',
        occasion: 'Private Bungalow Evening',
        location: 'Pune',
        date: '23 October 2026',
        rating: 5,
        message:
          'Thank you for the wonderful evening! Everyone thoroughly enjoyed the live performance and musical vibe.',
        screenshot: '/images/review2.jpg',
        verified: true,
      },
      {
        id: 'r3',
        clientName: 'Bela',
        occasion: 'Family Evening',
        location: 'Tiara Sky Villa, Lonavala',
        date: '2026',
        rating: 5,
        message:
          'We enjoyed sooo much.. you turned our family evening so beautiful. It was more than I expected!',
        screenshot: '/images/review3.jpg',
        verified: true,
      },
    ];
  }

  private formatDate(rawDate?: string): string {
    if (!rawDate) {
      return new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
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

  private mapApiFeedback(item: any): ClientReview {
    const numericId = Number(item?.id);
    return {
      id: Number.isFinite(numericId) ? `api-${numericId}` : `api-${Date.now()}`,
      apiId: Number.isFinite(numericId) ? numericId : undefined,
      clientName: String(item?.name ?? item?.clientName ?? item?.client_name ?? 'Guest'),
      occasion: String(item?.occasion ?? 'Client Feedback'),
      location: String(item?.location ?? 'Pune'),
      date: this.formatDate(item?.created_at ?? item?.date),
      rating: Number(item?.rating) || 5,
      message: String(item?.feedback ?? item?.message ?? item?.comment ?? ''),
      videoUrl: item?.video ?? item?.videoUrl ?? undefined,
      verified: false,
    };
  }

  loadFeedback() {
    this.loading.set(true);
    this.api.getAllFeedback().subscribe({
      next: (res) => {
        const list = Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : [];
        const apiReviews = list
          .map((item: any) => this.mapApiFeedback(item))
          .sort((a: ClientReview, b: ClientReview) => (b.apiId ?? 0) - (a.apiId ?? 0));
        this.reviews.set(apiReviews);
        this.loading.set(false);
      },
      error: () => {
        this.reviews.set([]);
        this.loading.set(false);
      },
    });
  }

  openScreenshot(review: ClientReview) {
    if (review.screenshot) {
      this.activeScreenshot.set(review);
    }
  }

  closeScreenshot() {
    this.activeScreenshot.set(null);
  }

  onVideoSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.selectedVideoFile = file;
    this.videoPreviewUrl.set(file ? URL.createObjectURL(file) : '');
  }

  openForm() {
    this.editingReviewId.set(null);
    this.errorMessage.set('');
    this.newReview = {
      clientName: '',
      message: '',
    };
    this.selectedVideoFile = null;
    this.videoPreviewUrl.set('');
    this.showForm.set(true);
  }

  openEditForm(review: ClientReview) {
    if (review.apiId == null) {
      return;
    }
    const targetId = review.apiId;
    this.editingReviewId.set(targetId);
    this.errorMessage.set('');
    this.newReview = {
      clientName: review.clientName,
      message: review.message,
    };
    this.selectedVideoFile = null;
    this.videoPreviewUrl.set(review.videoUrl ?? '');
    this.showForm.set(true);

    this.api.getFeedbackById(targetId).subscribe({
      next: (res) => {
        const item = res?.data ?? res;
        if (item && this.editingReviewId() === targetId) {
          this.newReview = {
            clientName: String(
              item?.name ?? item?.clientName ?? item?.client_name ?? review.clientName
            ),
            message: String(
              item?.feedback ?? item?.message ?? item?.comment ?? review.message
            ),
          };
          if (!this.selectedVideoFile) {
            this.videoPreviewUrl.set(String(item?.video ?? item?.videoUrl ?? review.videoUrl ?? ''));
          }
        }
      },
      error: () => {
        // Keep prefilled card values if single-item fetch fails
      },
    });
  }

  closeForm() {
    this.showForm.set(false);
    this.editingReviewId.set(null);
    this.selectedVideoFile = null;
    this.videoPreviewUrl.set('');
    this.errorMessage.set('');
  }

  toggleForm() {
    if (this.showForm()) {
      this.closeForm();
    } else {
      this.openForm();
    }
  }

  submitReview() {
    const name = this.newReview.clientName.trim();
    const feedback = this.newReview.message.trim();
    if (!name || !feedback || this.submitting()) {
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set('');
    const formData = new FormData();
    formData.append('name', name);
    formData.append('feedback', feedback);
    if (this.selectedVideoFile) {
      formData.append('video', this.selectedVideoFile);
    }
    const editId = this.editingReviewId();

    if (editId != null) {
      this.api.updateFeedback(editId, formData).subscribe({
        next: (res) => {
          const updatedItem = res?.data ?? res;
          const mapped = this.mapApiFeedback({
            id: editId,
            ...updatedItem,
            name: updatedItem?.name ?? name,
            feedback: updatedItem?.feedback ?? feedback,
          });
          this.reviews.update((items) =>
            items.map((item) => (item.apiId === editId ? mapped : item))
          );
          this.submitting.set(false);
          this.closeForm();
        },
        error: (err) => {
          this.submitting.set(false);
          this.errorMessage.set(
            err?.error?.data?.detail ||
              err?.error?.message ||
              'Failed to update feedback. Please try again.'
          );
        },
      });
      return;
    }

    this.api.createNewFeedback(formData).subscribe({
      next: (res) => {
        const createdItem = res?.data ?? res;
        const mapped = this.mapApiFeedback({
          ...createdItem,
          name: createdItem?.name ?? name,
          feedback: createdItem?.feedback ?? feedback,
        });
        this.reviews.update((items) => [mapped, ...items]);
        this.newReview = {
          clientName: '',
          message: '',
        };
        this.submitting.set(false);
        this.closeForm();
      },
      error: (err) => {
        this.submitting.set(false);
        this.errorMessage.set(
          err?.error?.data?.detail ||
            err?.error?.message ||
            'Failed to submit feedback. Please try again.'
        );
      },
    });
  }

  deleteReview(review: ClientReview) {
    if (review.apiId == null) {
      return;
    }
    const targetId = review.apiId;
    this.api.deleteFeedback(targetId).subscribe({
      next: () => {
        this.reviews.update((items) => items.filter((r) => r.apiId !== targetId));
      },
      error: (err) => {
        this.errorMessage.set(
          err?.error?.data?.detail ||
            err?.error?.message ||
            'Failed to delete feedback.'
        );
      },
    });
  }
}
