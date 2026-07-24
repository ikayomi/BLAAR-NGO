import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Avatar1 from "../../../assets/images/profile-1.png";
import Avatar2 from "../../../assets/images/profile-2.png";
import Avatar3 from "../../../assets/images/profile-3.png";
import Avatar4 from "../../../assets/images/profile-4.png";

const Team = () => {
  const team = [
    {
      name: "David Blaar",
      role: "Founder & CEO",
      img: Avatar1,
    },
    {
      name: "Jessica Jane",
      role: "Programs Director",
      img: Avatar2,
    },
    {
      name: "Tobi Ogugua",
      role: "Head of Operations",
      img: Avatar4,
    },
    {
      name: "Esther Enowey",
      role: "Comms Lead",
      img: Avatar3,
    },
  ];

  const journey = [
    { year: "2015", label: "Founded" },
    { year: "2017", label: "First Community Project" },
    { year: "2020", label: "Expanded to 10+ Communities" },
    { year: "2023", label: "Reached 10,000+ Beneficiaries" },
    { year: "2025", label: "Continuing to Grow" },
  ];


  return (
    <div>
      <section className="px-6 md:px12 mt-16 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Meet Our Team</h2>
        <p className="text-sm text-slate-500 mt-1 mb-8">
          The passionate people behind our mission
        </p>

        <Swiper
          modules={[Autoplay, Pagination]}
          slidesPerView={2}
          spaceBetween={20}
          breakpoints={{
            768: { slidesPerView: 4 },
          }}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          className=" sm:pb-10"
        >
          {team.map((member) => (
            <SwiperSlide key={member.name}>
              <div className="flex flex-col items-center">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-24 h-24 rounded-full object-cover mb-3"
                />
                <p className="font-semibold text-slate-900 text-sm">
                  {member.name}
                </p>
                <p className="text-xs text-slate-500">{member.role}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>


      </section>

     <section className="px-6 md:px-12 mt-6 mb-16">
        <h2 className="text-2xl font-bold text-slate-900 text-center mb-10">
          Our Journey
        </h2>

        <div className="relative flex flex-col md:flex-row md:items-start gap-8 md:gap-4">
          <div className="hidden md:block absolute top-2 left-0 right-0 h-0.5 bg-emerald-200" />
          {journey.map((j) => (
            <div
              key={j.year}
              className="relative flex md:flex-col items-center md:items-center gap-3 md:gap-2 flex-1 text-center"
            >
              <span className="w-4 h-4 rounded-full bg-emerald-600 shrink-0 md:mb-2 relative z-10" />
              <div className="md:mt-0">
                <p className="font-bold text-slate-900">{j.year}</p>
                <p className="text-xs text-slate-500 max-w-36 md:mx-auto">
                  {j.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>


    </div>
  );
};

export default Team;
