import { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { FaGraduationCap, FaHeartbeat, FaSeedling } from "react-icons/fa";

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
      { threshold: 0.3 }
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
          className="h-full rounded-full bg-emerald-600 transition-all duration- 1400 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
      <p className="text-xs text-slate-500 mt-2">{percent}% of goal reached</p>
    </div>
  );
}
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

const ProImpact = () => {
    
      const programs = [
        { label: "Education Access", percent: 82, icon: <FaGraduationCap /> },
        { label: "Healthcare Outreach", percent: 68, icon: <FaHeartbeat /> },
        { label: "Sustainable Livelihoods", percent: 74, icon: <FaSeedling /> },
      ];
    
    return (
        <div>
        <section className="px-6 md:px-12 mt-16">
        <Reveal>
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-1">
            Where Your Support Goes
          </h2>
          <p className="text-sm text-slate-500 text-center mb-8">
            Progress toward this year's program goals
          </p>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5">
          {programs.map((p, i) => (
            <Reveal key={p.label} delay={i * 150}>
              <ProgressBar {...p} />
            </Reveal>
          ))}
        </div>
      </section>

        </div>
    );
}

export default ProImpact;
