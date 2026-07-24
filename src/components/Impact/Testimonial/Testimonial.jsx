import React from "react";
import { FaQuoteLeft } from "react-icons/fa";
import { useState, useEffect, useRef } from "react";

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

const Testimonial = () => {
  return (
    <div>
      <section className="px-6 md:px-12 mt-6">
        <Reveal>
          <div className="bg-emerald-950 rounded-3xl p-8 md:p-14 text-center max-w-3xl mx-auto">
            <FaQuoteLeft className="text-emerald-400 text-2xl mx-auto mb-4" />
            <p className="text-white text-lg md:text-xl leading-relaxed">
              "Because of Blaar, our whole village now has access to clean water
              and a school our children can walk to safely."
            </p>
            <p className="text-emerald-300 text-sm font-semibold mt-4">
              — Community Elder, Owerri
            </p>
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default Testimonial;
