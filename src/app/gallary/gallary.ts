import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { BandService } from '../services/band.service';
import { PhotoService } from '../services/photo.service';
import { VideoService } from '../services/video.service';
import { GalleryItem } from '../models/band.models';

@Component({
  imports: [],
  selector: 'app-gallary',
  styleUrl: './gallary.css',
  templateUrl: './gallary.html',
})
export class Gallary implements OnInit {
  private bandService = inject(BandService);
  private photoService = inject(PhotoService);
  private videoService = inject(VideoService);

  ngOnInit() {
    void this.photoService.loadPhotos();
    void this.videoService.loadVideos();
  }

  readonly allItems = computed<GalleryItem[]>(() => {
    const apiPhotos: GalleryItem[] = this.photoService.photos().map((p) => ({
      id: `api-photo-${p.id}`,
      title: p.title,
      category: p.category,
      image: p.imageUrl,
      mediaType: 'image',
    }));

    const apiVideos: GalleryItem[] = this.videoService.videos().map((v) => ({
      id: `api-video-${v.id}`,
      title: v.title,
      category: v.category,
      videoUrl: v.videoUrl,
      mediaType: 'video',
    }));

    const staticImages: GalleryItem[] = [
      { id: 'static-img-1', title: 'Live Concert - Chate Campus', category: 'Images', image: 'assets/image/gallery-1.jpg', mediaType: 'image' },
      { id: 'static-img-2', title: 'Valentines Vibes - Thirsty Tiger', category: 'Images', image: 'assets/image/gallery-2.jpg', mediaType: 'image' },
      { id: 'static-img-3', title: 'The Musical Beings Live Concert', category: 'Images', image: 'assets/image/gallery-3.jpg', mediaType: 'image' },
      { id: 'static-img-4', title: 'Strings & Soul Acoustic Evening', category: 'Images', image: 'assets/image/gallery-4.jpg', mediaType: 'image' },
      { id: 'static-img-5', title: 'Melodies of Empowerment', category: 'Images', image: 'assets/image/gallery-5.jpg', mediaType: 'image' },
      { id: 'static-img-6', title: 'Clover Park Diwali Celebration', category: 'Images', image: 'assets/image/gallery-6.jpg', mediaType: 'image' },
      { id: 'static-img-7', title: 'Friday Night - Akshay Bansode', category: 'Images', image: 'assets/image/gallery-7.jpg', mediaType: 'image' },
    ];

    return [...apiPhotos, ...apiVideos, ...staticImages, ...this.bandService.gallery()].filter(
      (item) => (item.mediaType === 'video' ? Boolean(item.videoUrl?.trim()) : Boolean(item.image?.trim()))
    );
  });
  readonly selectedCategory = signal<string>('All');
  readonly activeLightboxItem = signal<GalleryItem | null>(null);
  readonly videoOrientations = signal<Record<string, 'horizontal' | 'vertical'>>({});

  readonly categories = [
    'All',
    'Live Videos',
    'Concert',
    'Live Band',
    'Diwali Pahat',
    'Images',
    'Acoustic',
    'Solo',
    '2 piece band',
    '3 piece band',
  ];

  readonly filteredGallery = computed(() => {
    const cat = this.selectedCategory();
    const items = this.allItems();
    const orientations = this.videoOrientations();
    const filtered =
      cat === 'All'
        ? items
        : cat === 'Images'
          ? items.filter((item) => item.category === 'Images' || item.mediaType === 'image')
          : items.filter((item) => item.category === cat);

    const getOrderRank = (item: GalleryItem): number => {
      if (item.mediaType !== 'video') return 3;
      const orientation = orientations[item.id];
      if (orientation === 'horizontal') return 0;
      if (orientation === 'vertical') return 2;
      return 1;
    };

    return [...filtered].sort((a, b) => getOrderRank(a) - getOrderRank(b));
  });

  onVideoMetadata(itemId: string, event: Event) {
    const video = event.target as HTMLVideoElement | null;
    if (!video || !video.videoWidth || !video.videoHeight) return;

    const orientation: 'horizontal' | 'vertical' =
      video.videoWidth >= video.videoHeight ? 'horizontal' : 'vertical';

    if (this.videoOrientations()[itemId] !== orientation) {
      this.videoOrientations.update((map) => ({
        ...map,
        [itemId]: orientation,
      }));
    }
  }

  setCategory(cat: string) {
    this.selectedCategory.set(cat);
  }

  openLightbox(item: GalleryItem) {
    this.activeLightboxItem.set(item);
  }

  closeLightbox() {
    this.activeLightboxItem.set(null);
  }

  nextImage() {
    const list = this.filteredGallery();
    const current = this.activeLightboxItem();
    if (!current) return;
    const index = list.findIndex((i) => i.id === current.id);
    const nextIndex = (index + 1) % list.length;
    this.activeLightboxItem.set(list[nextIndex]);
  }

  prevImage() {
    const list = this.filteredGallery();
    const current = this.activeLightboxItem();
    if (!current) return;
    const index = list.findIndex((i) => i.id === current.id);
    const prevIndex = (index - 1 + list.length) % list.length;
    this.activeLightboxItem.set(list[prevIndex]);
  }
}
