
import { Product, Category } from '../types';

const mockProducts: Product[] = [
  {
    id: 1,
    name: 'عسل السدر الملكي',
    category: 'عسل',
    price: 250,
    originalPrice: 300,
    imageUrl: 'https://picsum.photos/seed/honey1/400/400',
    description: 'أجود أنواع عسل السدر الطبيعي، غني بالفوائد الصحية والطعم الفريد.'
  },
  {
    id: 2,
    name: 'زيت حبة البركة الأصلي',
    category: 'زيوت',
    price: 80,
    imageUrl: 'https://picsum.photos/seed/oil1/400/400',
    description: 'زيت الحبة السوداء المعصور على البارد للحفاظ على خصائصه العلاجية.'
  },
  {
    id: 3,
    name: 'خلطة أعشاب الطاقة',
    category: 'أعشاب',
    price: 120,
    imageUrl: 'https://picsum.photos/seed/herbs1/400/400',
    description: 'مزيج فريد من الأعشاب الطبيعية لتعزيز النشاط والحيوية.'
  },
  {
    id: 4,
    name: 'عسل الغابة السوداء',
    category: 'عسل',
    price: 320,
    imageUrl: 'https://picsum.photos/seed/honey2/400/400',
    description: 'عسل نادر مستخلص من رحيق أزهار الغابات، ذو لون داكن وطعم قوي.'
  },
  {
    id: 5,
    name: 'مكسرات مشكلة فاخرة',
    category: 'مكسرات',
    price: 95,
    originalPrice: 110,
    imageUrl: 'https://picsum.photos/seed/nuts1/400/400',
    description: 'تشكيلة غنية من المكسرات الطازجة والمحمصة بعناية.'
  },
  {
    id: 6,
    name: 'زيت الزيتون البكر',
    category: 'زيوت',
    price: 150,
    imageUrl: 'https://picsum.photos/seed/oil2/400/400',
    description: 'عصرة أولى على البارد من أفضل مزارع الزيتون، نقي وصحي.'
  },
   {
    id: 7,
    name: 'عسل المجرى الأبيض',
    category: 'عسل',
    price: 450,
    imageUrl: 'https://picsum.photos/seed/honey3/400/400',
    description: 'عسل كريمي فاخر، معروف بلونه الأبيض النقي وفوائده العظيمة.'
  },
  {
    id: 8,
    name: 'مزيج الزيوت السبعة',
    category: 'زيوت',
    price: 200,
    originalPrice: 240,
    imageUrl: 'https://picsum.photos/seed/oil3/400/400',
    description: 'تركيبة مبتكرة من سبعة زيوت طبيعية للعناية بالشعر والبشرة.'
  }
];

const mockCategories: Category[] = ['عسل', 'زيوت', 'أعشاب', 'مكسرات'];

export const fetchProducts = (): Promise<Product[]> => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(mockProducts);
    }, 500); // Simulate network delay
  });
};

export const fetchCategories = (): Promise<(Category)[]> => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(mockCategories);
    }, 200);
  });
};
