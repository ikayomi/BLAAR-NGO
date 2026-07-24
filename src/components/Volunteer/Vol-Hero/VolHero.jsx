import React from "react";
import { useState, useEffect, useRef } from "react";
import VolImg from "../../../assets/images/Volunteer-Hero.png";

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
      { threshold: 0.15 },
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

const VolHero = () => {
  return (
    <div>
      <section className="">
        <Reveal>
          <div className="bg-emerald-950  overflow-hidden grid md:grid-cols-2 gap-8 items-center p-8 md:p-14">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                Become a <span className="text-emerald-400">Volunteer</span>
              </h1>
              <p className="text-emerald-100/80 mt-4 max-w-md text-sm md:text-base">
                Give your time and skills to help build stronger communities.
                Every hour you give creates real, lasting change.
              </p>
              <a
                href="#apply"
                className="inline-block mt-7 bg-emerald-500 hover:bg-emerald-600 transition-colors text-emerald-950 font-semibold px-6 py-3 rounded-full"
              >
                Apply Now
              </a>
            </div>
            <img
              src={VolImg}
              alt="Volunteers at work"
              className="rounded-2xl w-full h-56 md:h-72 object-cover"
            />
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default VolHero;
