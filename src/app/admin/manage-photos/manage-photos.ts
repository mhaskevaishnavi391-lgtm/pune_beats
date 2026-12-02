import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../../services/api';
import { PhotoItem } from '../../models/photo.model';
import { PhotoService } from '../../services/photo.service';

@Component({
  selector: 'app-manage-photos',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './manage-photos.html',
  styleUrl: './manage-photos.css',
})
export class ManagePhotos implements OnInit {
  private photoService = inject(PhotoService);
  private api = inject(Api);

  readonly photos = this.photoService.photos;
  readonly loading = this.photoService.loading;

  readonly categories = [
    'Images',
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
  category = 'Images';

  selectedFiles: File[] = [];
  readonly previewUrls = signal<string[]>([]);
  readonly uploading = signal(false);
  readonly uploadProgress = signal(0);
  readonly statusMessage = signal('');
  readonly errorMessage = signal('');

  readonly editingPhoto = signal<PhotoItem | null>(null);
  editTitle = '';
  editDescription = '';
  editCategory = 'Images';
  editPhotoFile: File | null = null;
  readonly editPreviewUrl = signal('');

  ngOnInit() {
    void this.photoService.loadPhotos();
  }

  onFilesSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const files = input.files ? Array.from(input.files) : [];
    this.selectedFiles = files;

    const urls = files.map((file) => URL.createObjectURL(file));
    this.previewUrls.set(urls);
  }

  onEditPhotoSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.editPhotoFile = file;
    this.editPreviewUrl.set(file ? URL.createObjectURL(file) : '');
  }

  async onUpload() {
    this.errorMessage.set('');
    this.statusMessage.set('');

    if (!this.title.trim()) {
      this.errorMessage.set('Please enter a photo title.');
      return;
    }
    if (this.selectedFiles.length === 0) {
      this.errorMessage.set('Please select at least one photo to upload.');
      return;
    }

    this.uploading.set(true);
    this.uploadProgress.set(0);

    try {
      await this.photoService.uploadPhotos(
        this.selectedFiles,
        {
          title: this.title.trim(),
          description: this.description.trim(),
          category: this.category,
        },
        (pct) => this.uploadProgress.set(pct)
      );

      this.statusMessage.set(
        `Uploaded ${this.selectedFiles.length} photo(s) to Gallery!`
      );
      this.title = '';
      this.description = '';
      this.selectedFiles = [];
      this.previewUrls.set([]);
    } catch (err: unknown) {
      this.errorMessage.set(
        err instanceof Error ? err.message : 'Failed to upload photos.'
      );
    } finally {
      this.uploading.set(false);
    }
  }

  startEdit(photo: PhotoItem) {
    this.editingPhoto.set(photo);
    this.editTitle = photo.title;
    this.editDescription = photo.description;
    this.editCategory = photo.category;
    this.editPhotoFile = null;
    this.editPreviewUrl.set(photo.imageUrl);

    const numericId = Number(photo.id);
    if (Number.isFinite(numericId)) {
      this.api.getNewPhotoById(numericId).subscribe({
        next: (res) => {
          const item = res?.data ?? res;
          if (!item || this.editingPhoto()?.id !== photo.id) {
            return;
          }
          this.editTitle = String(item?.title ?? photo.title);
          this.editDescription = String(item?.description ?? photo.description ?? '');
          this.editCategory = String(item?.category ?? photo.category);
          this.editPreviewUrl.set(String(item?.image ?? item?.imageUrl ?? photo.imageUrl));
        },
        error: () => {
          // Keep prefilled values if single-photo fetch fails
        },
      });
    }
  }

  cancelEdit() {
    this.editingPhoto.set(null);
    this.editPhotoFile = null;
    this.editPreviewUrl.set('');
  }

  async saveEdit() {
    const target = this.editingPhoto();
    if (!target || !this.editTitle.trim()) return;

    this.errorMessage.set('');
    this.statusMessage.set('');

    try {
      await this.photoService.updatePhoto(
        target.id,
        {
          title: this.editTitle.trim(),
          description: this.editDescription.trim(),
          category: this.editCategory,
        },
        this.editPhotoFile
      );
      this.statusMessage.set('Photo details updated.');
      this.cancelEdit();
    } catch (err: unknown) {
      this.errorMessage.set(
        err instanceof Error ? err.message : 'Failed to update photo.'
      );
    }
  }

  async deletePhoto(photo: PhotoItem) {
    this.errorMessage.set('');
    this.statusMessage.set('');

    try {
      await this.photoService.deletePhoto(photo);
      this.statusMessage.set('Photo deleted.');
    } catch (err: unknown) {
      this.errorMessage.set(
        err instanceof Error ? err.message : 'Failed to delete photo.'
      );
    }
  }
}
