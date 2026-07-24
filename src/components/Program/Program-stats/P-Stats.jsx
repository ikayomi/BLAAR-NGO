import React from "react";

  const stats = [
    { value: "20+", label: "Active Programs" },
    { value: "15K+", label: "Lives Impacted" },
    { value: "35+", label: "Communities" },
    { value: "100+", label: "Dedicated Volunteers" },
  ];

const PStats = () => {
  return (
    <div>
      <section className="px-6 md:px-12 mt-12 mb-10">
        <div className="bg-emerald-700 rounded-xl md:rounded-xl py-6 px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-white font-bold text-xl md:text-2xl">
                {s.value}
              </p>
              <p className="text-emerald-100/80 text-xs mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default PStats;
