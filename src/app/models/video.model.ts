export interface VideoItem {
  id: string;
  title: string;
  description: string;
  category: string;
  videoUrl: string;
  videoStoragePath?: string;
  thumbnailUrl?: string;
  thumbnailStoragePath?: string;
  createdAt: number;
  updatedAt?: number;
}
