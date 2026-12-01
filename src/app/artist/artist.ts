import { Component, signal } from '@angular/core';

export interface ArtistCard {
  roleLabel: string;
  title: string;
  toggleName?: string;
  description: string;
  highlights?: string[];
  image: string;
  alt: string;
  useBlurFit?: boolean;
}

@Component({
  selector: 'app-artists',
  standalone: true,
  imports: [],
  templateUrl: './artist.html',
  styleUrl: './artist.css',
})
export class Artists {
  readonly selectedIndex = signal<number | null>(null);
  readonly activeModalCard = signal<ArtistCard | null>(null);

  readonly artistCards: ArtistCard[] = [
    // Guitarists (2) + Sahil
    {
      roleLabel: 'BAND OWNER',
      title: 'AKSHAY BANSODE',
      toggleName: 'Explore',
      description:
        'Akshay Bansode – Professional Guitarist & Live Performer. With 12+ years of experience, he is a passionate guitarist, performer, mentor and founder of Beats Guitar Academy.',
      highlights: [
        'Playback guitarist for projects associated with T-Series and Zee.',
        'Featured in the Metro... In Dino promotional campaign alongside Sara Ali Khan, Aditya Roy Kapur and Anupam Kher.',
        'Performed at 1,000+ live concerts across India.',
        "Music judge at Pune's Got Talent and college competitions for 5+ years.",
        'Founder of Beats Guitar Academy, mentoring 700+ students over 10 years.',
        'Performed at prestigious venues including JW Marriott, Conrad, BKC Bandra, Goa and Amanora.',
        '100% repeat-client record, reflecting lasting client trust and satisfaction.',
        'Vision: To inspire the next generation of musicians through exceptional live performances, quality music education and unforgettable musical experiences.',
      ],
      image: 'assets/image/artist-1.jpg',
      alt: 'Akshay Bansode Guitarist',
      useBlurFit: true,
    },
    {
      roleLabel: 'GUITARIST SINGER',
      title: 'SAHIL',
      toggleName: 'Explore',
      description: 'Sahil — Western vocalist and acoustic guitarist bringing modern melodies and live unplugged energy to every stage.',
      highlights: [
        'Name: Sahil',
        'Speciality: Guitarist & Western Singer',
        'Genre: Western, Pop & Acoustic Unplugged',
      ],
      image: 'assets/image/artist-2.jpg',
      alt: 'Sahil Guitarist & Western Singer',
      useBlurFit: true,
    },
    {
      roleLabel: 'GUITARIST LEAD',
      title: 'KUSHAL',
      toggleName: 'Explore',
      description: 'Kushal — Lead & Western guitarist delivering high-energy solos, modern riffs, and tight stage rhythms.',
      highlights: [
        'Name: Kushal',
        'Speciality: Lead & Western Guitarist',
      ],
      image: 'assets/image/artist-3.jpg',
      alt: 'Kushal Lead Western Guitarist',
      useBlurFit: true,
    },
    {
      roleLabel: 'GUITARIST',
      title: 'PRATHMESH',
      toggleName: 'Explore',
      description: 'Live acoustic guitarist delivering soulful fingerstyle melodies, rhythmic strumming, and unplugged harmonies.',
      highlights: [
        'Speciality: Acoustic & Unplugged Guitar',
        'Genre: Bollywood Acoustic, Sufi & Western Covers',
      ],
      image: 'assets/image/artist-4.jpg',
      alt: 'Acoustic Guitarist',
      useBlurFit: true,
    },

    // Singers
    {
      roleLabel: 'VOCALIST',
      title: 'SONAM',
      toggleName: 'Explore',
      description: 'Sonam – A versatile vocalist performing Bollywood music, wedding shows & private gigs.',
      highlights: [
        'Name: Sonam',
        'Trained under legendary singer Suresh Wadkar at Gurukul–Ajivasan Music Academy.',
        'Professional artist focused on Harmonium and Keyboard.',
        'Teaching at two music academies and training students across various instruments.',
        'Performing in live shows and concerts for 8+ years.',
      ],
      image: 'assets/image/artist-5.jpg',
      alt: 'Male and Female Singers',
      useBlurFit: true,
    },
    {
      roleLabel: 'VOCALIST',
      title: 'DIKHSA',
      toggleName: 'Explore',
      description: 'Diksha – Professional vocal artist from Chakan, Pune performing live and karaoke shows.',
      highlights: [
        'Name: Diksha',
        'Speciality: Vocal',
        'Performance Type: Live & Karaoke',
        'Total Experience: 4 Years',
        'Achievements: Playback singer across numerous albums',
        'Address: Chakan, Pune',
      ],
      image: 'assets/image/artist-6.jpg',
      alt: 'Singer Diksha',
      useBlurFit: true,
    },
    {
      roleLabel: 'VOCALIST LIVE/KAROKE',
      title: 'KUMAR',
      toggleName: 'Explore',
      description: 'Kumar – Professional Singer & Vocal Coach from Pune with 17 years of Live & Karaoke stage experience.',
      highlights: [
        'Name: Kumar',
        'Speciality: Professional Singer & Vocal Coach',
        'Performance Type: Live & Karaoke',
        'Total Experience: 17 Years',
        'Achievements: Best Male Singer, Best Live Performer, Outstanding Vocalist, Best Playback Singing Performance, Excellence in Music & Entertainment, Best Stage Performer, Musical Excellence Award',
        'Address: Pune',
      ],
      image: 'assets/image/artist-7.jpg',
      alt: 'Singer Kumar',
      useBlurFit: true,
    },
    {
      roleLabel: 'VOCALIST',
      title: 'SATISH',
      toggleName: 'Explore',
      description: 'Versatile live vocalist bringing soulful melodies and energetic Bollywood & Sufi performances.',
      highlights: [
        'Speciality: Live Vocalist',
        'Genre: Bollywood, Sufi & Unplugged',
      ],
      image: 'assets/image/artist-vocalist-8.jpg',
      alt: 'Vocalist',
      useBlurFit: true,
    },
    {
      roleLabel: 'DRUMMER',
      title: 'KAIVALYA',
      toggleName: 'Explore',
      description: 'Dynamic live drummer and percussionist driving tight grooves and high-energy stage rhythms.',
      highlights: [
        'Speciality: Live Drums & Percussion',
        'Genre: Rock, Bollywood & Concert Shows',
      ],
      image: 'assets/image/artist-drummer-9.jpg',
      alt: 'Drummer',
      useBlurFit: true,
    },

    // Sound Specialist
    {
      roleLabel: 'SOUND SPECIALIST',
      title: 'BABALOO',
      toggleName: 'Explore',
      description: 'Professional sound engineering, stage setup, and live audio balancing.',
      highlights: [
        'Speciality: Sound Engineering & Stage Audio',
        'Expertise: Live Mixing, Tech Rider & Acoustics',
      ],
      image: 'assets/image/artist-8.jpg',
      alt: 'Sound Specialist',
      useBlurFit: true,
    },
  ];

  selectCard(index: number) {
    this.selectedIndex.update((current) => (current === index ? null : index));
  }

  openArtistModal(card: ArtistCard, event: Event) {
    event.stopPropagation();
    this.activeModalCard.set(card);
  }

  closeArtistModal() {
    this.activeModalCard.set(null);
  }
}
