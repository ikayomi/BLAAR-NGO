import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Gallery1 from "../../../assets/images/gallery-1.png";
import Gallery2 from "../../../assets/images/gallery-2.png";
import Gallery3 from "../../../assets/images/gallery-3.png";
import Gallery4 from "../../../assets/images/gallery-4.png";
import Avatar1 from "../../../assets/images/profile-1.png";
import Avatar2 from "../../../assets/images/profile-2.png";
import Avatar3 from "../../../assets/images/profile-3.png";
import Avatar4 from "../../../assets/images/profile-4.png";

function Stories() {
  const gallery = [Gallery1, Gallery2, Gallery3, Gallery4];
  const avatars = [Avatar1, Avatar2, Avatar3, Avatar4];
  return (
    <div>
      <section className="px-6  md:px-12 mt-10 sm:mt-16 grid md:grid-cols-2 gap-6 items-stretch">
        <div className="w-full overflow-hidden">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-1">
            Real Stories, Real Impact
          </h2>

          <p className="text-sm text-slate-500 mb-5">
            See how we are changing lives every day.
          </p>

          <Swiper
            modules={[Autoplay, Pagination]}
            slidesPerView={1}
            spaceBetween={16}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            className="w-full overflow-hidden rounded-2xl"
          >
            {gallery.map((src, i) => (
              <SwiperSlide key={i}>
                <img
                  src={src}
                  alt={`Community story ${i + 1}`}
                  className="block w-full h-56 rounded-2xl object-cover"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="bg-emerald-950 rounded-2xl p-6 sm:p-8 flex flex-col justify-center">
          <p className="text-white text-base sm:text-lg md:text-xl leading-relaxed">
            "ES-International gave me the opportunity to dream again. Today, I
            am back in school and building my future."
          </p>
          <p className="text-emerald-300 text-sm font-semibold mt-4">
            — Evan, 19
          </p>
          <div className="flex -space-x-3 mt-6">
            {avatars.map((src, i) => (
              <img
                key={i}
                src={src}
                alt="Community member"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-emerald-950 object-cover"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Stories;
