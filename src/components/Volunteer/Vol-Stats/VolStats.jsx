import React from 'react';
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


const VolStats = () => {
    
  const stats = [
    { value: "320+", label: "Active Volunteers" },
    { value: "8,600+", label: "Hours Contributed" },
    { value: "50+", label: "Programs Supported" },
  ];

    return (
        <div>
                <section className="px-6 md:px-12 mt-16">
        <Reveal>
          <div className="bg-emerald-700 rounded-2xl md:rounded-1xl py-6 px-8 grid grid-cols-3 gap-6 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-white font-bold text-xl md:text-2xl">
                  {s.value}
                </p>
                <p className="text-emerald-100/80 text-xs mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
        </div>
    );
}

export default VolStats;
