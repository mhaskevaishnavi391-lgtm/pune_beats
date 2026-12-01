export interface EventItem {
  id: string;
  name: string;
  date: string;
  location?: string;
  category: string;
  description: string;
  imageUrl: string;
  highlights?: string[];
  createdAt: number;
  updatedAt?: number;
}
