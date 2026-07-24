import React from "react";
import { FaHeart, FaLeaf } from "react-icons/fa";

const AbtMission = () => {
  return (
    <div>
      <section className="px-6 md:px-12 mt-10 grid md:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <span className="inline-flex w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 items-center justify-center mb-4">
            <FaLeaf />
          </span>
          <p className="font-bold text-lg text-slate-900 mb-1">Our Mission</p>
          <p className="text-sm text-slate-500">
            To empower lives and create leaders by providing opportunities,
            resources, and support to undertand commmunities.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <span className="inline-flex w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 items-center justify-center mb-4">
            <FaHeart />
          </span>
          <p className="font-bold text-lg text-slate-900 mb-1">Our Vision</p>
          <p className="text-sm text-slate-500">
            A world where every child has access to education, healthcare, and
            the chance to reach their full potential.
          </p>
        </div>
        <div className="bg-emerald-800 text-white rounded-2xl p-6 flex flex-col justify-center gap-4">
          <div>
            <p className="text-2xl font-bold">10+</p>
            <p className="text-xs text-emerald-100/70">Years of Impact</p>
          </div>
          <div>
            <p className="text-2xl font-bold">50+</p>
            <p className="text-xs text-emerald-100/70">Active Projects</p>
          </div>
          <div>
            <p className="text-2xl font-bold">100%</p>
            <p className="text-xs text-emerald-100/70">Community Focused</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AbtMission;
