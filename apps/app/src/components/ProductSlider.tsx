'use client';
import React, { useEffect, useRef, useCallback } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
// import { RiArrowLeftSFill, RiArrowRightSFill } from 'react-icons/ri';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { IProduct } from '@/types/types';
import ProductCard from './ProductCard';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6';
interface ProductSliderProps {
  products: IProduct[];
  loading: boolean;
}

const ProductSlider: React.FC<ProductSliderProps> = ({ products, loading }) => {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const swiperRef = useRef<any>(null);

  const featuredProducts = products.slice(0, 10);

  const updateSwiperNavigation = useCallback(() => {
    if (swiperRef.current && swiperRef.current.swiper) {
      const swiper = swiperRef.current.swiper;
      if (prevRef.current && nextRef.current) {
        swiper.params.navigation.prevEl = prevRef.current;
        swiper.params.navigation.nextEl = nextRef.current;
        swiper.navigation.destroy();
        swiper.navigation.init();
        swiper.navigation.update();
      }
    }
  }, []);

  useEffect(() => {
    updateSwiperNavigation();
  }, [updateSwiperNavigation]);

  return (
    <>
      {loading ? (
        <div className="flex flex-wrap items-center justify-center gap-5 md:flex-wrap mt-5 mb-5">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="w-full sm:w-[48%] md:w-[20%] min-w-[250px]"
            >
              {/* Skeleton Loading Placeholder */}
              <div className="w-full bg-gray-300 h-[250px] mb-4"></div>
              <div className="w-full bg-gray-200 h-[50px]"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="relative mt-2">
          <div className="absolute right-0 z-10 flex gap-2 -top-14">
            <button
              ref={prevRef}
              className="bg-green-700 hover:bg-green-600 text-white rounded-full p-3 h-10 w-10 shadow-lg flex justify-center items-center hover:scale-110 transition duration-300 ease-in-out"
            >
              <FaChevronLeft size={30} />
            </button>
            <button
              ref={nextRef}
              className="bg-green-700 hover:bg-green-600 text-white rounded-full p-3 h-10 w-10 shadow-lg flex justify-center items-center hover:scale-110 transition duration-300 ease-in-out"
            >
              <FaChevronRight size={30} />
            </button>
          </div>
          <Swiper
            ref={swiperRef}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              320: {
                slidesPerView: 1.3,
                spaceBetween: 10,
              },
              370: {
                slidesPerView: 2,
                spaceBetween: 10,
              },
              640: {
                slidesPerView: 2.2,
                spaceBetween: 20,
              },
              800: {
                slidesPerView: 2.6,
                spaceBetween: 10,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              1280: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
            }}
            modules={[Autoplay, Pagination, Navigation]}
            pagination={{
              dynamicBullets: true,
              clickable: true,
              renderBullet: (index, className) =>
                `<span class="custom-pag ${className}">${index + 1}</span>`,
            }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            className="mySwiper custom"
          >
            {featuredProducts.map((product) => (
              <SwiperSlide key={product.id} className="mb-10">
                <ProductCard ProductCard={product} slider={true} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}
    </>
  );
};

export default ProductSlider;
