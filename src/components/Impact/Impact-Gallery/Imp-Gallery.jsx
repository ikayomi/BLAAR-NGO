import React from "react";
import { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Gallery5 from '../../../assets/images/gallery-5.png'
import Gallery6 from '../../../assets/images/gallery-6.png'
import Gallery7 from '../../../assets/images/gallery-7.png'
import Gallery8 from '../../../assets/images/gallery-8.png'

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}


const ImpGallery = () => {
    console.log("The balller")
   const gallery = [Gallery5, Gallery6, Gallery7, Gallery8];

  return (
    <div>
      <section className="px-6 md:px-12 mt-16">
        <Reveal>
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-1">
            Moments of Impact
          </h2>
          <p className="text-sm text-slate-500 text-center mb-8">
            Glimpses from the communities we work with
          </p>
        </Reveal>
        <Reveal delay={100}>
          <Swiper
            modules={[Autoplay, Pagination]}
            slidesPerView={1}
            spaceBetween={12}
            breakpoints={{
              480: { slidesPerView: 2, spaceBetween: 16 },
              1024: { slidesPerView: 4, spaceBetween: 16 },
            }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            className="rounded-2xl pb-10"
          >
            {gallery.map((src, i) => (
              <SwiperSlide key={i}>
                <img
                  src={src}
                  alt={`Impact moment ${i + 1}`}
                  className="w-full h-48 sm:h-56 object-cover rounded-2xl transition-transform duration-500 hover:scale-105"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </section>
    </div>
  );
};

export default ImpGallery;
