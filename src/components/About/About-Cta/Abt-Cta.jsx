import React from "react";

const AbtCta = () => {
  return (
    <div>
      <section className="px-6 md:px-12 mb-10 mt-4">
        <div className="bg-emerald-900 rounded-3xl px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-white">
              Be Part of Our Story
            </h2>
            <p className="text-emerald-100/70 text-sm mt-1">
              Together, we can build a better future.
            </p>
          </div>
          <button className="bg-emerald-500 hover:bg-emerald-400 transition-colors text-emerald-950 font-semibold px-6 py-3 rounded-full whitespace-nowrap">
            Get Involved
          </button>
        </div>
      </section>
    </div>
  );
};

export default AbtCta;
