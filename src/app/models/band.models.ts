export interface Artist {
  id: string;
  name: string;
  role: string;
  icon: string;
  instrument: string;
  image: string;
  bio: string;
  speciality: string[];
}

export interface PastEvent {
  id: string;
  name: string;
  category: string;
  date: string;
  location: string;
  image: string;
  videoUrl?: string;
  description?: string;
  highlights?: string[];
}

export interface PerformancePackage {
  id: number;
  badge: string;
  icon: string;
  title: string;
  description: string;
  bestFor: string;
  features: string[];
  btnText: string;
  startingPrice?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image?: string;
  videoUrl?: string;
  mediaType: 'image' | 'video';
}

export interface AudioTrack {
  id: string;
  title: string;
  artist: string;
  duration: string;
  genre: string;
}

export interface BookingInquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  artistOrPackage: string;
  eventDate: string;
  message: string;
  createdAt: string;
  status: 'Pending' | 'Confirmed' | 'Completed';
}
