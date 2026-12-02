import { Injectable, signal } from '@angular/core';
import {
  Artist,
  PastEvent,
  PerformancePackage,
  GalleryItem,
  AudioTrack,
  BookingInquiry,
} from '../models/band.models';

@Injectable({
  providedIn: 'root',
})
export class BandService {
  // 1. Artists Signal
  readonly artists = signal<Artist[]>([
    {
      id: 'akshay',
      name: 'Akshay Bansode',
      role: 'Professional Guitarist & Live Performer',
      icon: '🎸',
      instrument: 'Acoustic, Fingerstyle & Lead Guitar',
      image: '/images/artist-guitarist.jpg',
      bio: 'With 12+ years of stage experience, Akshay is a T-Series & Zee playback guitarist, featured in Metro... In Dino, performed 1,000+ live Western concerts, judged Pune’s Got Talent for 5+ years, and founded Beats Guitar Academy (700+ students mentored).',
      speciality: ['1,000+ Live Concerts', 'T-Series & Zee Playback', 'Beats Guitar Academy (700+ Students)'],
    },
    {
      id: 'riya',
      name: 'Riya Sharma',
      role: 'Lead Vocalist',
      icon: '🎤',
      instrument: 'Lead Vocalist (Soprano & Semi-Classical)',
      image: '/images/artist-singer.jpg',
      bio: 'Soulful versatile singer known for Bollywood dance anthems, retro mashups, and Sufi melodies.',
      speciality: ['Bollywood Dance Hits', 'Sufi & Ghazal', 'English Pop'],
    },
    {
      id: 'punit',
      name: 'Punit Varma',
      role: 'Drummer & Percussionist',
      icon: '🥁',
      instrument: 'Acoustic Drums, Cajon & Octapad',
      image: '/images/artist-drummer.jpg',
      bio: 'Rhythm powerhouse driving high-energy dance grooves for college festivals and live concert stages.',
      speciality: ['Rock Drumming', 'Latin Cajon Grooves', 'Fusion Beats'],
    },
    {
      id: 'niya',
      name: 'Niya Raut',
      role: 'Keyboard Player',
      icon: '🎹',
      instrument: 'Synthesizer, Acoustic Piano & Organ',
      image: 'https://images.unsplash.com/photo-1571974599782-87624638275e?w=500',
      bio: 'Classically trained pianist weaving harmonic textures, synth solos, and ambient background layers.',
      speciality: ['Jazz Chord Progressions', 'Synth Leads', 'Orchestral Arrangements'],
    },
    {
      id: 'poonam',
      name: 'Poonam Agrawal',
      role: 'Electric Guitarist',
      icon: '⚡',
      instrument: 'Electric Lead Guitar & Distortion Riffs',
      image: '/images/artist-electric-guitarist.jpg',
      bio: 'Dynamic electric guitarist delivering soaring guitar solos, crunch riffs, and blues bends.',
      speciality: ['Hard Rock Solos', 'Blues Scales', 'Stage Performance Energy'],
    },
    {
      id: 'rishabh',
      name: 'Rishabh Malhotra',
      role: 'Anchor & Emcee',
      icon: '🎙️',
      instrument: 'Stage Host, Crowd Engagement & Voiceover',
      image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=500',
      bio: 'Energetic multilingual stage host who keeps audiences engaged, dancing, and singing along.',
      speciality: ['Crowd Interaction', 'Bilingual Hosting (Hindi/English)', 'Event Flow Coordination'],
    },
  ]);

  // 2. Past Events Signal
  readonly events = signal<PastEvent[]>([
    {
      id: 'diwali-pahat',
      name: 'Diwali Pahat Sangeet Mehfil',
      category: 'Diwali Pahat',
      date: '03 November 2026',
      location: 'Sarasbaug, Pune',
      image: '/images/diwali-celebration.jpg',
      videoUrl: '/video/diwali-pahat.mp4',
      description: 'Soulful early-morning classical and devotional performance ushering in the festival of lights.',
      highlights: ['Morning 5:30 AM concert', '500+ attendees', 'Acoustic & Flute fusion'],
    },
    {
      id: 'diwali-celebration',
      name: 'Diwali Celebration - Live by Beats Band',
      category: 'Diwali Celebration',
      date: '22 November 2026',
      location: 'Ajinkyataara Resort, Pune',
      image: 'assets/image/past-event-2.jpg',
      description: 'MPF presents Diwali Celebration: an electrifying live morning performance by Beats Band at Ajinkyataara Resort, Pune.',
      highlights: ['22 November · 7:00 AM onwards', 'Full Beats Band live concert', 'Ajinkyataara Resort, Pune'],
    },
    {
      id: 'corporate-gala',
      name: 'Corporate Annual Gala & Awards',
      category: 'Corporate',
      date: '18 September 2026',
      location: 'JW Marriott, Senapati Bapat Rd, Pune',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=600',
      description: 'Premium musical set for an IT leader gala featuring acoustic entry and rock finale.',
      highlights: ['Corporate audience of 400+', 'Multi-genre medley', 'Live Sound Engineer Prachi Pawar'],
    },
    {
      id: 'track-composing',
      name: 'Original Track Music Composing',
      category: 'Composing',
      date: '12 October 2026',
      location: 'Pune Beats Music Studio, Pune',
      image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600',
      description: 'In-studio jam session crafting original Pune Beats indie acoustic compositions.',
      highlights: ['Original guitar riffs', 'Full band harmony sessions', 'Studio arrangement'],
    },
    {
      id: 'studio-recording',
      name: 'Live Band Studio Recording Session',
      category: 'Recording',
      date: '05 August 2026',
      location: 'Sound Space Studio, Pune',
      image: 'https://images.unsplash.com/photo-1598653222000-6b7b7a552625?w=600',
      description: 'Multi-track live instrument and vocal recording session for upcoming online releases.',
      highlights: ['24-track live console', 'Acoustic drum capture', 'Clean vocal master'],
    },
    {
      id: 'college-fest',
      name: 'College Music Festival',
      category: 'College Fest',
      date: '15 August 2026',
      location: 'COEP Ground, Pune',
      image: 'assets/image/past-event-6.jpg',
      description: 'High-octane headline concert for over 2,000 enthusiastic college students featuring live acoustic and rock sets.',
      highlights: ['Stage performance with live crowd', 'Rock & Bollywood anthems', 'Headline 2-hour set'],
    },
    {
      id: 'rock-night',
      name: 'Live Rock Night',
      category: 'Rock Night',
      date: '20 July 2026',
      location: 'Koregaon Park, Pune',
      image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600',
      description: 'Electrifying classic rock and Bollywood rock mashups at one of Pune’s top lounges.',
      highlights: ['Electric guitar solos', 'Driving drum beats', 'Full house attendance'],
    },
  ]);

  // 3. Performance Packages Signal
  readonly packages = signal<PerformancePackage[]>([
    {
      id: 1,
      badge: 'Intimate & Acoustic',
      icon: '🎸',
      title: 'Solo Guitarist',
      description: 'Soulful acoustic melodies, fingerstyle guitar, and warm vocal sets for cozy settings.',
      bestFor: 'Cafes, Art Shows, Private Dinners',
      features: [
        '1 Lead Acoustic/Electric Guitarist (Akshay Bansode)',
        'Bollywood Acoustic & Western Pop/Indie sets',
        'Compact amplifier & vocal microphone included',
      ],
      btnText: 'Book Solo Guitarist',
      startingPrice: '₹8,000',
    },
    {
      id: 2,
      badge: 'Unplugged Harmony',
      icon: '🎤🎸',
      title: 'Duo Band',
      description: 'A rich two-piece ensemble combining guitar and vocal harmonies with optional percussion.',
      bestFor: 'Cocktail Evenings, Rooftop Gigs, Birthday Parties',
      features: [
        '2 Artists (Guitar + Lead Vocalist or Cajon)',
        'Interactive audience sing-alongs & requests',
        'Stereo PA sound system setup included',
      ],
      btnText: 'Book Duo Band',
      startingPrice: '₹15,000',
    },
    {
      id: 3,
      badge: 'Power Trio',
      icon: '🥁🎸🎤',
      title: '3 Piece Band',
      description: 'High-energy trio delivering tight live rhythm, driving beats, and anthemic live hits.',
      bestFor: 'Sangeet Nights, College Fests, Club Evenings',
      features: [
        '3 Artists (Guitar + Singer + Drums or Keyboard)',
        'Upbeat Bollywood Dance, Rock & Retro sets',
        'Full stage audio mixing & monitor setup',
      ],
      btnText: 'Book 3 Piece Band',
      startingPrice: '₹28,000',
    },
    {
      id: 4,
      badge: 'Full Stage Show',
      icon: '⚡🎵',
      title: 'Connect Band',
      description: 'The ultimate live concert experience with our complete ensemble, lighting, and sound crew.',
      bestFor: 'Grand Weddings, Corporate Galas, Festivals',
      features: [
        'Complete 6-7 Artist Lineup (All instruments + Anchor)',
        'Dedicated Tech Rider & Live Sound Engineer (Prachi Pawar)',
        'Full concert sound, mics & stage coordination',
      ],
      btnText: 'Connect with Full Band',
      startingPrice: '₹55,000',
    },
  ]);

  // 4. Gallery Signal
  readonly gallery = signal<GalleryItem[]>([
    // Concert (Only the 4 requested concert videos)
    {
      id: 'vc4',
      title: 'Concert Stage Performance 3',
      category: 'Concert',
      videoUrl: '/video/concert3.mp4',
      mediaType: 'video',
    },
    {
      id: 'vc1',
      title: 'Live Concert Show Highlights',
      category: 'Concert',
      videoUrl: '/video/concert.mp4',
      mediaType: 'video',
    },
    {
      id: 'vc2',
      title: 'Concert Stage Performance 1',
      category: 'Concert',
      videoUrl: '/video/concert1.mp4',
      mediaType: 'video',
    },
    {
      id: 'v1',
      title: 'Pune Beats Live Concert Show',
      category: 'Concert',
      videoUrl: '/video/concert1.video.mp4',
      mediaType: 'video',
    },

    // Live Videos (Only the 3 requested live videos)
    {
      id: 'vl1',
      title: 'Live Video Performance 1',
      category: 'Live Videos',
      videoUrl: '/video/live-video.mp4',
      mediaType: 'video',
    },
    {
      id: 'vl2',
      title: 'Live Video Performance 2',
      category: 'Live Videos',
      videoUrl: '/video/live1-video.mp4',
      mediaType: 'video',
    },
    {
      id: 'vl3',
      title: 'Live Video Performance 3',
      category: 'Live Videos',
      videoUrl: '/video/live2-video.mp4',
      mediaType: 'video',
    },

    // Live Band (Only the 4 requested live band videos)
    {
      id: 'lb1',
      title: 'Live Band Performance 1',
      category: 'Live Band',
      videoUrl: '/video/live-band.mp4',
      mediaType: 'video',
    },
    {
      id: 'lb2',
      title: 'Live Band Performance 2',
      category: 'Live Band',
      videoUrl: '/video/live-band1.mp4',
      mediaType: 'video',
    },
    {
      id: 'lb3',
      title: 'Live Band Performance 3',
      category: 'Live Band',
      videoUrl: '/video/live-band2.mp4',
      mediaType: 'video',
    },
    {
      id: 'lb4',
      title: 'Live Band Performance 4',
      category: 'Live Band',
      videoUrl: '/video/live-band3.mp4',
      mediaType: 'video',
    },

    // Diwali Pahat
    {
      id: 'vd1',
      title: 'Diwali Pahat Live Performance',
      category: 'Diwali Pahat',
      videoUrl: '/video/diwali-pahat.mp4',
      mediaType: 'video',
    },

    // Images



    {
      id: 'img7',
      title: 'Band Live Moment 1',
      category: 'Images',
      image: 'assets/image/image.jpg.jpeg',
      mediaType: 'image',
    },



    // Acoustic (4 acoustic videos)
    {
      id: 'va1',
      title: 'Acoustic Session 1',
      category: 'Acoustic',
      videoUrl: '/video/acoustic.mp4',
      mediaType: 'video',
    },
    {
      id: 'va2',
      title: 'Acoustic Session 2',
      category: 'Acoustic',
      videoUrl: '/video/acoustic1.mp4',
      mediaType: 'video',
    },
    {
      id: 'va3',
      title: 'Acoustic Session 3',
      category: 'Acoustic',
      videoUrl: '/video/acoustic2.mp4',
      mediaType: 'video',
    },
    {
      id: 'va4',
      title: 'Acoustic Session 4',
      category: 'Acoustic',
      videoUrl: '/video/acoustic3.mp4',
      mediaType: 'video',
    },
  ]);

  // 5. Audio Tracks for Persistent Music Player
  readonly audioTracks = signal<AudioTrack[]>([
    {
      id: 't1',
      title: 'Pune Beats Acoustic Jam',
      artist: 'Akshay Bansode & Riya Sharma',
      duration: '3:20',
      genre: 'Acoustic Medley',
    },
    {
      id: 't2',
      title: 'Diwali Pahat Sangeet (Live)',
      artist: 'Pune Beats Ensemble',
      duration: '4:15',
      genre: 'Devotional Fusion',
    },
    {
      id: 't3',
      title: 'Electric Rock Solo Riffs',
      artist: 'Poonam Agrawal & Akshay Bansode',
      duration: '2:45',
      genre: 'Rock Instrumental',
    },
    {
      id: 't4',
      title: 'Bollywood Retro Sing-Along',
      artist: 'Riya Sharma & Punit Varma',
      duration: '3:50',
      genre: 'Bollywood Mashup',
    },
  ]);

  readonly currentTrack = signal<AudioTrack>(this.audioTracks()[0]);
  readonly isPlaying = signal<boolean>(false);

  // 6. Inquiries saved in localStorage
  readonly inquiries = signal<BookingInquiry[]>(this.loadInquiries());

  private loadInquiries(): BookingInquiry[] {
    try {
      const data = localStorage.getItem('pune_beats_inquiries');
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  saveInquiry(inquiry: Omit<BookingInquiry, 'id' | 'createdAt' | 'status'>): BookingInquiry {
    const newInquiry: BookingInquiry = {
      ...inquiry,
      id: 'PB-' + Math.floor(1000 + Math.random() * 9000),
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'Pending',
    };

    const updated = [newInquiry, ...this.inquiries()];
    this.inquiries.set(updated);
    try {
      localStorage.setItem('pune_beats_inquiries', JSON.stringify(updated));
    } catch (e) {
      console.error('Storage error:', e);
    }
    return newInquiry;
  }

  // Audio player controls
  togglePlay() {
    this.isPlaying.update((val) => !val);
  }

  selectTrack(track: AudioTrack) {
    this.currentTrack.set(track);
    this.isPlaying.set(true);
  }

  nextTrack() {
    const list = this.audioTracks();
    const currentIndex = list.findIndex((t) => t.id === this.currentTrack().id);
    const nextIndex = (currentIndex + 1) % list.length;
    this.currentTrack.set(list[nextIndex]);
    this.isPlaying.set(true);
  }

  prevTrack() {
    const list = this.audioTracks();
    const currentIndex = list.findIndex((t) => t.id === this.currentTrack().id);
    const prevIndex = (currentIndex - 1 + list.length) % list.length;
    this.currentTrack.set(list[prevIndex]);
    this.isPlaying.set(true);
  }
}
