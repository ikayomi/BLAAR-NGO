import React from "react";
import { useState } from "react";

const ProHero = () => {
  console.log("mentallllll");

  const [activeFilter, setActiveFilter] = useState("All");

  const filters = [
    "All",
    "Education",
    "Healthcare",
    "Empowerment",
    "Community",
  ];

    const stats = [
    { value: "20+", label: "Active Programs" },
    { value: "15K+", label: "Lives Impacted" },
    { value: "35+", label: "Communities" },
    { value: "100+", label: "Dedicated Volunteers" },
  ];

  const programs = [
    {
      title: "Education for All",
      desc: "Providing quality education and learning materials for children.",
      img: "https://picsum.photos/seed/eduAll/700/700",
      projects: null,
      category: "Education",
      size: "large",
    },
    {
      title: "Community Healthcare",
      desc: "Improving access to healthcare and promoting healthy living.",
      img: "https://picsum.photos/seed/healthcare/500/300",
      projects: "100+ Projects",
      category: "Healthcare",
      size: "wide",
      light: true,
    },
    {
      title: "Youth Leadership",
      desc: "Equipping young people with skills and leadership opportunities.",
      img: "https://picsum.photos/seed/youthlead/400/300",
      projects: "60+ Projects",
      category: "Empowerment",
      size: "small",
    },
    {
      title: "Women Empowerment",
      desc: "Supporting women with skills, resources, and opportunities.",
      img: "https://picsum.photos/seed/women/400/300",
      projects: "40+ Projects",
      category: "Community",
      size: "small",
    },
  ];
  const filtered =
    activeFilter === "All"
      ? programs
      : programs.filter((p) => p.category === activeFilter);

  return (
    <div>
      

      <section className="px-6 md:px-12 mt-8 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
          Our Programs
        </h1>
        <p className="text-sm text-slate-500 mt-2">
          Programs designed to create sustainable impact in communities.
        </p>
      </section>

   

    </div>
  );
};

export default ProHero;
