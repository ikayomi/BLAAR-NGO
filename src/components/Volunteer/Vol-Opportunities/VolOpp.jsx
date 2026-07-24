import React from "react";
import { useState, useEffect, useRef } from "react";
import {
  FaChalkboardTeacher,
  FaHeartbeat,
  FaBullhorn,
  FaUsers,
} from "react-icons/fa";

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

const VolOpp = () => {
  const opportunities = [
    {
      icon: <FaChalkboardTeacher />,
      title: "Teaching Assistant",
      desc: "Support classroom learning and mentor students after school.",
      commitment: "4 hrs / week",
    },
    {
      icon: <FaHeartbeat />,
      title: "Healthcare Support",
      desc: "Assist community health outreach and wellness campaigns.",
      commitment: "Weekends",
    },
    {
      icon: <FaBullhorn />,
      title: "Event Coordinator",
      desc: "Help plan and run fundraising and awareness events.",
      commitment: "Flexible",
    },
    {
      icon: <FaUsers />,
      title: "Community Outreach",
      desc: "Connect with families and share information on our programs.",
      commitment: "2-3 hrs / week",
    },
  ];

  return (
    <div>
      <section className="px-6 md:px-12 mt-16">
        <Reveal>
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-1">
            Volunteer Opportunities
          </h2>
          <p className="text-sm text-slate-500 text-center mb-8">
            Find a role that matches your time and interests.
          </p>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {opportunities.map((o, i) => (
            <Reveal key={o.title} delay={i * 100}>
              <div className="bg-white rounded-2xl p-6 shadow-sm h-full flex flex-col">
                <span className="inline-flex w-11 h-11 rounded-full bg-emerald-100 text-emerald-700 items-center justify-center text-lg mb-4">
                  {o.icon}
                </span>
                <p className="font-semibold text-slate-900 mb-1">{o.title}</p>
                <p className="text-sm text-slate-500 flex-1">{o.desc}</p>
                <p className="text-xs font-medium text-emerald-700 mt-4">
                  {o.commitment}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};

export default VolOpp;
