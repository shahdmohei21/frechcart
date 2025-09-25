"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  bgColor: string;
}

const HeroSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  const heroSlides: HeroSlide[] = [
    {
      id: 1,
      title: "Premium Cookies",
      subtitle: "COKOLADNI KOLUTICI",
      description: "Delicious chocolate cookies made with premium ingredients",
      image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=250&fit=crop&crop=center",
      bgColor: "bg-orange-100",
    },
    {
      id: 2,
      title: "Fresh Products",
      subtitle: "DAILY ESSENTIALS",
      description: "Get your daily essentials delivered fresh to your door",
      image:
        "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=250&fit=crop&crop=center",
      bgColor: "bg-blue-100",
    },
    {
      id: 3,
      title: "Organic Fruits",
      subtitle: "FARM FRESH",
      description: "Handpicked organic fruits from local farms",
      image:
        "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400&h=250&fit=crop&crop=center",
      bgColor: "bg-yellow-100",
    },
  ];

  const nextSlide = (): void => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = (): void => {
    setCurrentSlide(
      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
    );
  };

  const goToSlide = (index: number): void => {
    setCurrentSlide(index);
  };

  const currentSlideData = heroSlides[currentSlide];

  return (
    <div className="relative mb-6 md:mb-8">
      <div
        className={`${currentSlideData.bgColor} rounded-lg mx-4 md:mx-6 my-4 overflow-hidden`}
      >
        <div className="flex flex-col md:flex-row items-center justify-between p-4 md:p-8 min-h-[250px] md:min-h-[300px]">
          {/* Content Section */}
          <div className="flex-1 max-w-md text-center md:text-left mb-4 md:mb-0">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              {currentSlideData.title}
            </h2>
            <p className="text-sm text-gray-600 mb-4 font-semibold">
              {currentSlideData.subtitle}
            </p>
            <p className="text-gray-700 mb-6 text-sm md:text-base">
              {currentSlideData.description}
            </p>
            <button
              className="bg-green-600 hover:bg-green-700 text-white px-4 md:px-6 py-2 rounded-md text-sm md:text-base transition-colors duration-200"
              type="button"
            >
              Shop Now
            </button>
          </div>

          {/* Image Section */}
          <div className="flex-1 flex justify-center">
            <div className="relative w-full max-w-xs md:max-w-sm">
              <Image
                src={currentSlideData.image}
                alt={currentSlideData.title}
                width={400}
                height={250}
                className="w-full h-auto rounded-lg shadow-lg object-cover"
                priority={currentSlide === 0} // Priority loading for first slide
                sizes="(max-width: 768px) 320px, 400px"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Controls */}
      <button
        onClick={prevSlide}
        className="absolute left-2 md:left-8 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:bg-gray-50 transition-colors duration-200"
        type="button"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-2 md:right-8 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:bg-gray-50 transition-colors duration-200"
        type="button"
        aria-label="Next slide"
      >
        <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
      </button>

      {/* Dots Indicator */}
      <div className="flex justify-center mt-4 gap-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 rounded-full transition-colors duration-200 ${
              index === currentSlide ? "bg-green-600" : "bg-gray-300"
            }`}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSection;
