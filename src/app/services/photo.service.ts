import { Injectable, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environments';
import { PhotoItem } from '../models/photo.model';
import { Api } from './api';

@Injectable({
  providedIn: 'root',
})
export class PhotoService {
  private api = inject(Api);
  private readonly apiOrigin = new URL(environment.apiBaseUrl).origin;

  readonly photos = signal<PhotoItem[]>([]);
  readonly loading = signal<boolean>(false);
  readonly error = signal<string>('');

  constructor() {
    void this.loadPhotos();
  }

  async loadPhotos(): Promise<void> {
    this.loading.set(true);
    this.error.set('');
    try {
      const res = await firstValueFrom(this.api.getNewPhotos());
      const rawList = Array.isArray(res)
        ? res
        : Array.isArray(res?.data)
        ? res.data
        : Array.isArray(res?.photos)
        ? res.photos
        : [];
      this.photos.set(rawList.map((item: any) => this.mapApiPhoto(item)));
    } catch (err: unknown) {
      this.error.set(
        err instanceof Error ? err.message : 'Unable to load photos from API.'
      );
    } finally {
      this.loading.set(false);
    }
  }

  async uploadPhotos(
    files: File[],
    meta: { title: string; description: string; category: string },
    onProgress?: (percent: number) => void
  ): Promise<void> {
    for (let i = 0; i < files.length; i++) {
      const formData = new FormData();
      formData.append(
        'title',
        files.length > 1 ? `${meta.title} (${i + 1})` : meta.title
      );
      formData.append('category', meta.category);
      formData.append('description', meta.description);
      formData.append('image', files[i]);

      await firstValueFrom(this.api.createNewPost(formData));
      onProgress?.(Math.round(((i + 1) / files.length) * 100));
    }
    await this.loadPhotos();
  }

  async updatePhoto(
    id: string,
    updates: { title: string; description: string; category: string },
    photoFile?: File | null
  ): Promise<void> {
    const numericId = Number(id);
    if (Number.isNaN(numericId)) {
      throw new Error('Invalid photo ID.');
    }

    const formData = new FormData();
    formData.append('title', updates.title);
    formData.append('category', updates.category);
    formData.append('description', updates.description);
    if (photoFile) {
      formData.append('image', photoFile);
    }

    await firstValueFrom(this.api.updateNewPost(numericId, formData));
    await this.loadPhotos();
  }

  async deletePhoto(photo: PhotoItem): Promise<void> {
    const numericId = Number(photo.id);
    if (Number.isNaN(numericId)) {
      throw new Error('Invalid photo ID.');
    }

    await firstValueFrom(this.api.deleteNewPost(numericId));
    this.photos.update((list) => list.filter((p) => p.id !== photo.id));
  }

  private mapApiPhoto(raw: any): PhotoItem {
    const rawImage = String(raw?.image_url ?? raw?.imageUrl ?? raw?.image ?? '');
    const imageUrl =
      rawImage && !rawImage.startsWith('http') && !rawImage.startsWith('data:')
        ? `${this.apiOrigin}/${rawImage.replace(/^\/+/, '')}`
        : rawImage;

    return {
      id: String(raw?.id ?? raw?.photo_id ?? ''),
      title: String(raw?.title ?? ''),
      category: String(raw?.category ?? 'Images'),
      description: String(raw?.description ?? ''),
      imageUrl,
      createdAt: raw?.created_at ? new Date(raw.created_at).getTime() : Date.now(),
    };
  }
}
