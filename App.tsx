
import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import { Product } from './types';
import { fetchProducts, fetchCategories } from './services/mockApi';
import { Category } from './types';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [productsData, categoriesData] = await Promise.all([
          fetchProducts(),
          fetchCategories(),
        ]);
        setProducts(productsData);
        setCategories(categoriesData);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') {
      return products;
    }
    return products.filter(product => product.category === selectedCategory);
  }, [products, selectedCategory]);

  return (
    <div className="bg-gray-50 text-gray-800">
      <Header />
      <main>
        <Hero />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-3xl font-extrabold text-center mb-4 text-gray-900">منتجاتنا المميزة</h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-8">
            اكتشف تشكيلتنا المختارة من أجود أنواع العسل والزيوت الطبيعية والأعشاب النادرة.
          </p>
          <CategoryFilter 
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
          {loading ? (
             <div className="text-center py-10">
                <p className="text-lg text-gray-500">جاري تحميل المنتجات...</p>
             </div>
          ) : (
            <ProductGrid products={filteredProducts} />
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
