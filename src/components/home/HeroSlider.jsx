import { useState, useEffect } from 'react';

const HeroSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // img papkasidan rasmlar
  const images = [
    '/img/hero.jpg',
    '/img/exterior1.jpg',
    '/img/exterior2.jpg',
    '/img/exterior3.jpg',
    '/img/exterior4.JPG',
    '/img/hall1.jpg',
    '/img/hall2.jpg',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Har 5 sekundda o'zgaradi

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 scale-105 ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}
    </div>
  );
};

export default HeroSlider;
