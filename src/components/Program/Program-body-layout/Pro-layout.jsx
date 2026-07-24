import React from "react";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import Education from "../../../assets/images/Education-for-all.png";
import Empowerment from "../../../assets/images/Women-Empowerment.png";
import YouthEmp from "../../../assets/images/Youth Emp.png";
import StudentConf from "../../../assets/images/gallery-5.png";
const ProLayout = () => {
  console.log("Blaar layout is active ");
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = [
    "All",
    "Education",
    "Healthcare",
    "Empowerment",
    "Community",
  ];

  const programs = [
    {
      title: "Education for All",
      desc: "Providing quality education and learning materials for children.",
      img: Education,
      projects: null,
      category: "Education",
    },
    {
      title: "Student Conferences",
      desc: "Improving access to healthcare and promoting healthy living.",
      img:StudentConf ,
      projects: "100+ Projects",
      category: "Healthcare",
      light: true,
    },
    {
      title: "Youth Leadership",
      desc: "Equipping young people with skills and leadership opportunities.",
      img: YouthEmp,
      category: "Empowerment",
    },
    {
      title: "Women Empowerment",
      desc: "Supporting women with skills, resources, and opportunities.",
      img: Empowerment,
      category: "Community",
    },
  ];
  const filtered =
    activeFilter === "All"
      ? programs
      : programs.filter((p) => p.category === activeFilter);

  const ProgramCard = ({ p }) => (
    <div
      className={`relative h-80 rounded-xl overflow-hidden group ${
        p.light ? "bg-white" : ""
      }`}
    >
      {p.light ? (
        <div className="flex flex-col md:flex-row h-full">
          <img
            src={p.img}
            alt={p.title}
            className="w-full md:w-2/5 h-32 md:h-full object-cover"
          />
          <div className="p-4 flex-1">
            <p className="font-bold text-slate-900">{p.title}</p>
            <p className="text-xs text-slate-500 mt-1 mb-3">{p.desc}</p>
            <button className="bg-emerald-700 hover:bg-emerald-800 transition-colors text-white text-xs font-semibold px-4 py-2 rounded-full">
              Learn More
            </button>
            {p.projects && (
              <p className="text-[11px] text-slate-400 mt-2">{p.projects}</p>
            )}
          </div>
        </div>
      ) : (
        <>
          <img
            src={p.img}
            alt={p.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 p-4 md:p-5 w-full">
            <p className="text-white font-bold text-lg md:text-xl mb-1">
              {p.title}
            </p>
            <p className="text-white/80 text-sm mb-3">{p.desc}</p>
            <button className="bg-white hover:bg-emerald-50 transition-colors text-emerald-800 text-xs font-semibold px-4 py-2 rounded-full">
              Learn More
            </button>
           
          </div>
        </>
      )}
    </div>
  );

  return (
    <div>
      <section className="hidden md:grid px-6 md:px-12 mt-8 grid-cols-2 gap-5 md:h-105 mb-70">
        {filtered.map((p) => (
          <div key={p.title} className={p.size === "large" ? "row-span-2" : ""}>
            <ProgramCard p={p} />
          </div>
        ))}
      </section>

      <section className="md:hidden mt-8">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={1.1}
          spaceBetween={14}
          centeredSlides={false}
          className="px-6!"
          autoplay={{ delay: 4000, disableOnInteraction: false }}
        >
          {filtered.map((p) => (
            <SwiperSlide key={p.title}>
              <ProgramCard p={p} />
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </div>
  );
};

export default ProLayout;
