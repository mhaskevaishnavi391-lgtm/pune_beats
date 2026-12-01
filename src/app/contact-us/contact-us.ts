import { AfterViewInit, Component, ElementRef, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { BandService } from '../services/band.service';
import { BookingInquiry } from '../models/band.models';

@Component({
  imports: [FormsModule],
  selector: 'app-contact-us',
  styleUrl: './contact-us.css',
  templateUrl: './contact-us.html',
})
export class ContactUs implements OnInit, AfterViewInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private bandService = inject(BandService);
  private elRef = inject(ElementRef<HTMLElement>);
  private observer: IntersectionObserver | null = null;

  readonly isVisible = signal(false);

  contactPerson = {
    name: 'Akshay Bansode',
    role: 'Lead Guitarist & Booking Coordinator',
    phone: '+91 7276672748',
    rawPhone: '7276672748',
    email: 'akshaydbansode2@gmail.com',
    location: 'FC Road, Shivajinagar, Pune, Maharashtra 411005',
  };

  formData = {
    name: '',
    email: '',
    phone: '',
    artist: 'Guitarist Akshay Bansode',
    eventDate: '',
    message: '',
  };

  submitted = false;
  createdInquiry: BookingInquiry | null = null;
  whatsAppUrl = '';

  ngOnInit() {
    const pkg = this.route.snapshot.queryParamMap.get('package');
    if (pkg) {
      this.formData.artist = pkg;
    }
  }

  ngAfterViewInit() {
    if (typeof IntersectionObserver === 'undefined') {
      this.isVisible.set(true);
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.isVisible.set(true);
          }
        }
      },
      { threshold: 0.15 }
    );

    const section = this.elRef.nativeElement.querySelector('.contact-section');
    if (section) {
      this.observer.observe(section);
    } else {
      this.isVisible.set(true);
    }
  }

  ngOnDestroy() {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
  }

  onSubmit() {
    if (this.formData.name && (this.formData.phone || this.formData.email)) {
      this.createdInquiry = this.bandService.saveInquiry({
        name: this.formData.name,
        phone: this.formData.phone,
        email: this.formData.email,
        artistOrPackage: this.formData.artist,
        eventDate: this.formData.eventDate,
        message: this.formData.message,
      });

      const messageText = encodeURIComponent(
        `Hello Akshay, I submitted a booking request for Pune Beats!\n\n` +
        `🔖 Booking ID: ${this.createdInquiry.id}\n` +
        `👤 Name: ${this.formData.name}\n` +
        `📞 Phone: ${this.formData.phone}\n` +
        `🎸 Requirement: ${this.formData.artist}\n` +
        `📅 Event Date: ${this.formData.eventDate || 'To be decided'}\n` +
        `💬 Notes: ${this.formData.message || 'None'}\n\n` +
        `Please confirm date availability.`
      );

      this.whatsAppUrl = `https://wa.me/917276672748?text=${messageText}`;
      this.submitted = true;
    }
  }

  resetForm() {
    this.formData = {
      name: '',
      email: '',
      phone: '',
      artist: 'Guitarist Akshay Bansode',
      eventDate: '',
      message: '',
    };
    this.submitted = false;
    this.createdInquiry = null;
  }
}
