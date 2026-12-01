import { Injectable, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environments';
import { VideoItem } from '../models/video.model';
import { Api } from './api';

@Injectable({
  providedIn: 'root',
})
export class VideoService {
  private api = inject(Api);
  private readonly apiOrigin = new URL(environment.apiBaseUrl).origin;

  readonly videos = signal<VideoItem[]>([]);
  readonly loading = signal<boolean>(false);
  readonly error = signal<string>('');

  constructor() {
    void this.loadVideos();
  }

  async loadVideos(): Promise<void> {
    this.loading.set(true);
    this.error.set('');
    try {
      const res = await firstValueFrom(this.api.getAllVideos());
      const rawList = Array.isArray(res)
        ? res
        : Array.isArray(res?.data)
          ? res.data
          : Array.isArray(res?.videos)
            ? res.videos
            : [];
      this.videos.set(rawList.map((item: any) => this.mapApiVideo(item)));
    } catch (err: unknown) {
      this.error.set(
        err instanceof Error ? err.message : 'Unable to load videos from API.'
      );
    } finally {
      this.loading.set(false);
    }
  }

  async uploadVideo(
    videoFile: File,
    _thumbnailFile: File | null,
    meta: { title: string; description: string; category: string },
    onProgress?: (percent: number) => void
  ): Promise<void> {
    const formData = new FormData();
    formData.append('title', meta.title);
    formData.append('category', meta.category);
    formData.append('description', meta.description);
    formData.append('video', videoFile);

    onProgress?.(40);
    await firstValueFrom(this.api.createNewVideo(formData));
    onProgress?.(100);
    await this.loadVideos();
  }

  async updateVideo(
    id: string,
    updates: { title: string; description: string; category: string },
    videoFile?: File | null
  ): Promise<void> {
    const numericId = Number(id);
    if (Number.isNaN(numericId)) {
      throw new Error('Invalid video ID.');
    }

    const formData = new FormData();
    formData.append('title', updates.title);
    formData.append('category', updates.category);
    formData.append('description', updates.description);
    if (videoFile) {
      formData.append('video', videoFile);
    }

    await firstValueFrom(this.api.updateVideo(numericId, formData));
    await this.loadVideos();
  }

  async deleteVideo(video: VideoItem): Promise<void> {
    const numericId = Number(video.id);
    if (Number.isNaN(numericId)) {
      throw new Error('Invalid video ID.');
    }

    await firstValueFrom(this.api.deleteVideo(numericId));
    this.videos.update((list) => list.filter((v) => v.id !== video.id));
  }

  private mapApiVideo(raw: any): VideoItem {
    const rawVideo = String(raw?.video_url ?? raw?.videoUrl ?? raw?.video ?? '');
    const videoUrl =
      rawVideo && !rawVideo.startsWith('http') && !rawVideo.startsWith('blob:')
        ? `${this.apiOrigin}/${rawVideo.replace(/^\/+/, '')}`
        : rawVideo;

    return {
      id: String(raw?.id ?? raw?.video_id ?? ''),
      title: String(raw?.title ?? ''),
      category: String(raw?.category ?? 'Concert'),
      description: String(raw?.description ?? ''),
      videoUrl,
      createdAt: raw?.created_at ? new Date(raw.created_at).getTime() : Date.now(),
    };
  }
}
