import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { About } from '../about-us/about-us';
import { Artists } from '../artist/artist';
import { ContactUs } from '../contact-us/contact-us';
import { Gallary } from '../gallary/gallary';
import { Navbar } from '../navbar/navbar';
import { PastEvents } from '../past-event/past-event';
import { Performance } from '../performance/performance';
import { Reviews } from '../reviews/reviews';
import { VideoService } from '../services/video.service';

export interface HeroSlide {
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  image: string;
  alt: string;
}

@Component({
  selector: 'app-public-site',
  standalone: true,
  imports: [
    Navbar,
    About,
    Performance,
    Artists,
    Gallary,
    Reviews,
    PastEvents,
    ContactUs,
  ],
  templateUrl: './public-site.html',
  styleUrl: './public-site.css',
})
export class PublicSite implements OnInit, OnDestroy {
  private videoService = inject(VideoService);
  readonly uploadedVideos = this.videoService.videos;

  readonly homeSlides: HeroSlide[] = [
    {
      badge: 'FEATURED T-SERIES ARTIST',
      titlePrefix: 'CELEBRITY',
      titleHighlight: 'GUITARIST',
      description:
        'Featured in the T-Series film Metro... In Dino alongside Sara Ali Khan, Aditya Roy Kapur, and Raghav Chaitanya—bringing Bollywood-caliber artistry to every live stage.',
      ctaText: 'Explore Performances',
      ctaHref: '#performance',
      image: 'assets/image/home-hero-1.jpg',
      alt: 'BEATS BAND Live Performance 1',
    },
    {
      badge: '5+ YEARS OF JUDGING EXCELLENCE',
      titlePrefix: 'ESTEEMED JUDGE FOR',
      titleHighlight: 'SINGING COMPETITIONS',
      description:
        'Honored to mentor and judge emerging vocal talent across leading college festivals and cultural competitions for over five years.',
      ctaText: 'Meet Our Artists',
      ctaHref: '#artist',
      image: 'assets/image/home-hero-2.jpg',
      alt: 'BEATS BAND Live Performance 2',
    },
    {
      badge: 'THE ACOUSTIC NIGHT EXPERIENCE',
      titlePrefix: 'HEAL WITH',
      titleHighlight: 'MUSIC',
      description:
        'Step into The Acoustic Night—a soulful, unplugged evening of heartfelt melodies crafted to soothe the mind, uplift spirits, and bring people together.',
      ctaText: 'Book Your Event',
      ctaHref: '#contact',
      image: 'assets/image/home-hero-3.jpg',
      alt: 'BEATS BAND Live Performance 3',
    },
  ];

  readonly currentSlide = signal(0);
  private slideTimer: ReturnType<typeof setInterval> | null = null;

  ngOnInit() {
    this.startAutoSlide();
  }

  ngOnDestroy() {
    this.stopAutoSlide();
  }

  private startAutoSlide() {
    this.stopAutoSlide();
    this.slideTimer = setInterval(() => {
      this.nextSlide();
    }, 1800);
  }

  private stopAutoSlide() {
    if (this.slideTimer) {
      clearInterval(this.slideTimer);
      this.slideTimer = null;
    }
  }

  nextSlide() {
    this.currentSlide.update((idx) => (idx + 1) % this.homeSlides.length);
  }

  prevSlide() {
    this.currentSlide.update(
      (idx) => (idx - 1 + this.homeSlides.length) % this.homeSlides.length
    );
  }

  goToSlide(index: number) {
    this.currentSlide.set(index);
    this.startAutoSlide();
  }
}
