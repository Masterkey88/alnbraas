
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-gray-800" style={{ backgroundImage: 'url(https://picsum.photos/seed/hero/1600/600)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-48 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight">
          جودة الطبيعة في كل قطرة
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-200">
          نقدم لكم أنقى المنتجات الطبيعية من العسل والزيوت والأعشاب، مختارة بعناية لصحتكم.
        </p>
        <div className="mt-8 flex justify-center">
          <a
            href="#"
            className="inline-block bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-transform transform hover:scale-105 duration-300"
          >
            اكتشف منتجاتنا
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
