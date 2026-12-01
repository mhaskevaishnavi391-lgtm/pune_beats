export interface PhotoItem {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  storagePath?: string;
  createdAt: number;
  updatedAt?: number;
}
