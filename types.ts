
export type Category = 'عسل' | 'زيوت' | 'أعشاب' | 'مكسرات';

export interface Product {
  id: number;
  name: string;
  category: Category;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  description: string;
}
