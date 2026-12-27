
import { apiGet } from './api';

export type Dish = {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  tag?: string;
};

type BackendMenuItem = {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  imageUrl?: string;
  available: boolean;
};

export async function getMenu(): Promise<Dish[]> {
  const items = await apiGet<BackendMenuItem[]>('/menu');

  return items.map((item) => ({
    id: item.id,
    name: item.name,
    category: item.category,
    description: item.description,
    price: item.price,
    image: item.imageUrl || '',
  }));
}
