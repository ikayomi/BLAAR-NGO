import React from 'react';
import { useState,useEffect, useRef } from 'react';
import { FaHandsHelping, FaClock, FaSeedling } from 'react-icons/fa';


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


  const benefits = [
    {
      icon: <FaHandsHelping />,
      title: "Make Real Impact",
      desc: "Directly support children and families in underserved communities.",
    },
    {
      icon: <FaClock />,
      title: "Flexible Schedule",
      desc: "Choose commitments that fit your time, from weekly to one-off events.",
    },
    {
      icon: <FaSeedling />,
      title: "Grow With Us",
      desc: "Build new skills, gain experience, and connect with like-minded people.",
    },
  ];

const VolWhy = () => {
    return (
        <div>
             <section className="px-6 md:px-12 mt-14">
        <Reveal>
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-1">
            Why Volunteer With Us
          </h2>
          <p className="text-sm text-slate-500 text-center mb-8">
            Your time is one of the most powerful gifts you can give.
          </p>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 120}>
              <div className="bg-white rounded-2xl p-6 shadow-sm h-full">
                <span className="inline-flex w-11 h-11 rounded-full bg-emerald-100 text-emerald-700 items-center justify-center text-lg mb-4">
                  {b.icon}
                </span>
                <p className="font-semibold text-slate-900 mb-1">{b.title}</p>
                <p className="text-sm text-slate-500">{b.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section> 
        </div>
    );
}

export default VolWhy;
