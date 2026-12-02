import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../../services/api';
import { VideoItem } from '../../models/video.model';
import { VideoService } from '../../services/video.service';

@Component({
  selector: 'app-manage-videos',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './manage-videos.html',
  styleUrl: './manage-videos.css',
})
export class ManageVideos implements OnInit {
  private videoService = inject(VideoService);
  private api = inject(Api);

  readonly videos = this.videoService.videos;
  readonly loading = this.videoService.loading;
  readonly categories = [
    'Concert',
    'Live Band',
    'Diwali Pahat',
    'Acoustic',
    'Solo',
    '2 piece band',
    '3 piece band',
  ];

  title = '';
  description = '';
  category = 'Concert';

  videoFile: File | null = null;
  readonly videoPreviewUrl = signal<string>('');

  readonly uploading = signal(false);
  readonly uploadProgress = signal(0);
  readonly statusMessage = signal('');
  readonly errorMessage = signal('');

  readonly editingVideo = signal<VideoItem | null>(null);
  editTitle = '';
  editDescription = '';
  editCategory = 'Concert';
  editVideoFile: File | null = null;

  ngOnInit() {
    void this.videoService.loadVideos();
  }

  onVideoSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.videoFile = file;
    this.videoPreviewUrl.set(file ? URL.createObjectURL(file) : '');
  }

  onEditVideoSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    this.editVideoFile = input.files?.[0] ?? null;
  }

  async onUpload() {
    this.errorMessage.set('');
    this.statusMessage.set('');

    if (!this.title.trim()) {
      this.errorMessage.set('Please enter a video title.');
      return;
    }
    if (!this.videoFile) {
      this.errorMessage.set('Please select a video file to upload.');
      return;
    }

    this.uploading.set(true);
    this.uploadProgress.set(0);

    try {
      await this.videoService.uploadVideo(
        this.videoFile,
        null,
        {
          title: this.title.trim(),
          description: this.description.trim(),
          category: this.category,
        },
        (pct) => this.uploadProgress.set(pct)
      );

      this.statusMessage.set('Performance video uploaded successfully!');
      this.title = '';
      this.description = '';
      this.videoFile = null;
      this.videoPreviewUrl.set('');
    } catch (err: unknown) {
      this.errorMessage.set(
        err instanceof Error ? err.message : 'Failed to upload video.'
      );
    } finally {
      this.uploading.set(false);
    }
  }

  readonly editPreviewUrl = signal('');

  startEdit(video: VideoItem) {
    this.editingVideo.set(video);
    this.editTitle = video.title;
    this.editDescription = video.description;
    this.editCategory = video.category;
    this.editVideoFile = null;
    this.editPreviewUrl.set(video.videoUrl);

    const numericId = Number(video.id);
    if (Number.isFinite(numericId)) {
      this.api.getVideoById(numericId).subscribe({
        next: (res) => {
          const item = res?.data ?? res;
          if (!item || this.editingVideo()?.id !== video.id) {
            return;
          }
          this.editTitle = String(item?.title ?? video.title);
          this.editDescription = String(item?.description ?? video.description ?? '');
          this.editCategory = String(item?.category ?? video.category);
          this.editPreviewUrl.set(String(item?.video ?? item?.videoUrl ?? video.videoUrl));
        },
        error: () => {
          // Keep prefilled values if single-video fetch fails
        },
      });
    }
  }

  cancelEdit() {
    this.editingVideo.set(null);
    this.editVideoFile = null;
    this.editPreviewUrl.set('');
  }

  async saveEdit() {
    const target = this.editingVideo();
    if (!target || !this.editTitle.trim()) return;

    this.errorMessage.set('');
    this.statusMessage.set('');

    try {
      await this.videoService.updateVideo(
        target.id,
        {
          title: this.editTitle.trim(),
          description: this.editDescription.trim(),
          category: this.editCategory,
        },
        this.editVideoFile
      );
      this.statusMessage.set('Video details updated.');
      this.cancelEdit();
    } catch (err: unknown) {
      this.errorMessage.set(
        err instanceof Error ? err.message : 'Failed to update video.'
      );
    }
  }

  async deleteVideo(video: VideoItem) {
    this.errorMessage.set('');
    this.statusMessage.set('');

    try {
      await this.videoService.deleteVideo(video);
      this.statusMessage.set('Video deleted.');
    } catch (err: unknown) {
      this.errorMessage.set(
        err instanceof Error ? err.message : 'Failed to delete video.'
      );
    }
  }
}
