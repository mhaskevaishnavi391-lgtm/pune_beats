import { Component, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { EventService } from '../../services/event.service';
import { PhotoService } from '../../services/photo.service';
import { VideoService } from '../../services/video.service';

export interface RecentUploadItem {
  id: string;
  type: 'Photo' | 'Video' | 'Past Event';
  title: string;
  category: string;
  createdAt: number;
  route: string;
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class AdminDashboard {
  private authService = inject(AuthService);
  private photoService = inject(PhotoService);
  private videoService = inject(VideoService);
  private eventService = inject(EventService);
  private router = inject(Router);

  readonly sidebarOpen = signal(false);
  readonly currentUrl = signal(this.router.url);

  readonly totalPhotos = computed(() => this.photoService.photos().length);
  readonly totalVideos = computed(() => this.videoService.videos().length);
  readonly totalEvents = computed(() => this.eventService.events().length);
  readonly adminEmail = computed(() => this.authService.currentUser()?.email ?? 'Admin');

  readonly isOverviewRoute = computed(() => {
    const url = this.currentUrl().split('?')[0];
    return url === '/admin' || url === '/admin/dashboard';
  });

  readonly recentUploads = computed<RecentUploadItem[]>(() => {
    const photos: RecentUploadItem[] = this.photoService.photos().map((p) => ({
      id: p.id,
      type: 'Photo',
      title: p.title,
      category: p.category,
      createdAt: p.createdAt,
      route: '/admin/photos',
    }));

    const videos: RecentUploadItem[] = this.videoService.videos().map((v) => ({
      id: v.id,
      type: 'Video',
      title: v.title,
      category: v.category,
      createdAt: v.createdAt,
      route: '/admin/videos',
    }));

    const events: RecentUploadItem[] = this.eventService.events().map((e) => ({
      id: e.id,
      type: 'Past Event',
      title: e.name,
      category: e.category,
      createdAt: e.createdAt,
      route: '/admin/events',
    }));

    return [...photos, ...videos, ...events]
      .sort((a, b) => b.createdAt - a.createdAt)
      .slice(0, 8);
  });

  constructor() {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.currentUrl.set(e.urlAfterRedirects);
        this.sidebarOpen.set(false);
      });
  }

  toggleSidebar() {
    this.sidebarOpen.update((v) => !v);
  }

  closeSidebar() {
    this.sidebarOpen.set(false);
  }

  formatDate(ts: number): string {
    return new Date(ts).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }

  async onLogout() {
    await this.authService.logout();
  }
}
