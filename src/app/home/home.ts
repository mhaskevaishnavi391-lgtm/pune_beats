import { Component, OnDestroy, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit, OnDestroy {
  bandName = 'BEATS BAND';

  subtitle = 'Feel The Music. Live The Moment.';

  description =
    'Experience the magic of live music with talented musicians, energetic performances and unforgettable entertainment for every celebration.';

  location = 'PUNE, MAHARASHTRA';

  readonly slides = [
    {
      src: 'assets/image/home-hero-1.jpg',
      alt: 'Beats Band live acoustic performance',
    },
    {
      src: 'assets/image/home-hero-2.jpg',
      alt: 'Beats Band electric guitar stage performance',
    },
    {
      src: 'assets/image/home-hero-3.jpg',
      alt: 'Beats Band live singing and guitar',
    },
  ];

  readonly activeIndex = signal(0);
  private slideTimer: ReturnType<typeof setInterval> | null = null;

  ngOnInit() {
    this.slideTimer = setInterval(() => {
      this.activeIndex.update((i) => (i + 1) % this.slides.length);
    }, 3500);
  }

  ngOnDestroy() {
    if (this.slideTimer) {
      clearInterval(this.slideTimer);
      this.slideTimer = null;
    }
  }

  goToSlide(index: number) {
    this.activeIndex.set(index);
  }
}
