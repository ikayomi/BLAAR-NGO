import React from "react";
import { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import {
  FaChild,
  FaMapMarkerAlt,
  FaUsers,
  FaHandHoldingHeart,
} from "react-icons/fa";

/* ---------- Reveal-on-scroll wrapper ---------- */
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
/* ---------- Animated count-up number ---------- */
function CountUp({ end, prefix = "", suffix = "", duration = 1500 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const numericEnd = Number(String(end).replace(/[^0-9.]/g, ""));
          const start = performance.now();
          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.floor(eased * numericEnd));
            if (progress < 1) requestAnimationFrame(tick);
            else setValue(numericEnd);
          };
          requestAnimationFrame(tick);
          observer.unobserve(el);
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}
/* ---------- Animated progress bar ---------- */
function ProgressBar({ label, percent, icon }) {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setWidth(percent);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [percent]);

  return (
    <div ref={ref} className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <span className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
          {icon}
        </span>
        <p className="font-semibold text-slate-900">{label}</p>
      </div>
      <div className="w-full h-2.5 rounded-full bg-emerald-50 overflow-hidden">
        <div
          className="h-full rounded-full bg-emerald-600 transition-all duration-1400 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
      <p className="text-xs text-slate-500 mt-2">{percent}% of goal reached</p>
    </div>
  );
}

const Impact = () => {
  const stats = [
    { icon: <FaChild />, end: 12450, label: "Children Reached" },
    { icon: <FaMapMarkerAlt />, end: 85, label: "Communities" },
    { icon: <FaUsers />, end: 320, label: "Volunteers" },
    {
      icon: <FaHandHoldingHeart />,
      end: 98750,
      label: "Donations Raised",
      prefix: "$",
    },
  ];

  return (
    <div>
      <section className="px- md:px- mt-">
        <Reveal>
          <div className="bg-emerald-950 overflow-hidden relative p-8 md:p-16 text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight max-w-2xl mx-auto">
              Our Impact, <span className="text-emerald-400">In Numbers</span>
            </h1>
            <p className="text-emerald-100/80 mt-4 max-w-lg mx-auto text-sm md:text-base">
              Every number here is a life changed. See how your support turns
              into real, lasting change across communities.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="px-6 md:px-12 mt-10 md:mt-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 120}>
              <div className="bg-white rounded-2xl p-6 text-center shadow-sm h-full">
                <span className="inline-flex w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 items-center justify-center text-lg mb-3">
                  {s.icon}
                </span>
                <p className="font-bold text-slate-900 text-2xl leading-tight">
                  <CountUp end={s.end} prefix={s.prefix || ""} />
                </p>
                <p className="text-xs text-slate-500 mt-1">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Impact;
