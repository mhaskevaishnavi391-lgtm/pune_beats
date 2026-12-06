import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface ShowBooking {
  id: string;
  organiserName: string;
  eventDate: string;
  eventTime: string;
  phoneNumber: string;
  eventVenue: string;
  totalAmount: number | null;
  remainingAmount: number | null;
  advancePayment: number | null;
  allPaid: boolean;
  createdAt: number;
}

const STORAGE_KEY = 'pune_beats_admin_shows';

@Component({
  selector: 'app-manage-shows',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './manage-shows.html',
  styleUrl: './manage-shows.css',
})
export class ManageShows {
  readonly shows = signal<ShowBooking[]>(this.loadShows());
  readonly statusMessage = signal('');
  readonly errorMessage = signal('');
  readonly editingShowId = signal<string | null>(null);

  organiserName = '';
  eventDate = '';
  eventTime = '';
  phoneNumber = '';
  eventVenue = '';
  totalAmount: number | null = null;
  remainingAmount: number | null = null;
  advancePayment: number | null = null;
  allPaid = false;

  private loadShows(): ShowBooking[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // ignore storage errors
    }
    return [];
  }

  private persistShows(items: ShowBooking[]) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }

  private resetForm() {
    this.editingShowId.set(null);
    this.organiserName = '';
    this.eventDate = '';
    this.eventTime = '';
    this.phoneNumber = '';
    this.eventVenue = '';
    this.totalAmount = null;
    this.remainingAmount = null;
    this.advancePayment = null;
    this.allPaid = false;
  }

  onSaveShow() {
    this.errorMessage.set('');
    this.statusMessage.set('');

    if (!this.organiserName.trim() || !this.eventDate.trim() || !this.eventVenue.trim()) {
      this.errorMessage.set('Please enter Organiser Name, Event Date, and Event Venue.');
      return;
    }

    const editId = this.editingShowId();
    if (editId) {
      const updated = this.shows().map((s) =>
        s.id === editId
          ? {
              ...s,
              organiserName: this.organiserName.trim(),
              eventDate: this.eventDate,
              eventTime: this.eventTime,
              phoneNumber: this.phoneNumber.trim(),
              eventVenue: this.eventVenue.trim(),
              totalAmount: this.totalAmount,
              remainingAmount: this.remainingAmount,
              advancePayment: this.advancePayment,
              allPaid: this.allPaid,
            }
          : s
      );
      this.shows.set(updated);
      this.persistShows(updated);
      this.statusMessage.set('Show details updated successfully!');
      this.resetForm();
      return;
    }

    const newShow: ShowBooking = {
      id: `show-${Date.now()}`,
      organiserName: this.organiserName.trim(),
      eventDate: this.eventDate,
      eventTime: this.eventTime,
      phoneNumber: this.phoneNumber.trim(),
      eventVenue: this.eventVenue.trim(),
      totalAmount: this.totalAmount,
      remainingAmount: this.remainingAmount,
      advancePayment: this.advancePayment,
      allPaid: this.allPaid,
      createdAt: Date.now(),
    };

    const updated = [newShow, ...this.shows()];
    this.shows.set(updated);
    this.persistShows(updated);
    this.statusMessage.set('Show saved successfully!');
    this.resetForm();
  }

  startEdit(show: ShowBooking) {
    this.errorMessage.set('');
    this.statusMessage.set('');
    this.editingShowId.set(show.id);
    this.organiserName = show.organiserName;
    this.eventDate = show.eventDate;
    this.eventTime = show.eventTime;
    this.phoneNumber = show.phoneNumber;
    this.eventVenue = show.eventVenue;
    this.totalAmount = show.totalAmount;
    this.remainingAmount = show.remainingAmount;
    this.advancePayment = show.advancePayment;
    this.allPaid = show.allPaid;
  }

  cancelEdit() {
    this.resetForm();
  }

  deleteShow(show: ShowBooking) {
    const updated = this.shows().filter((s) => s.id !== show.id);
    this.shows.set(updated);
    this.persistShows(updated);
    if (this.editingShowId() === show.id) {
      this.resetForm();
    }
    this.statusMessage.set('Show removed.');
  }
}
