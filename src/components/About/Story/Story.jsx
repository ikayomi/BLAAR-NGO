import React from "react";
import { FaPlay } from "react-icons/fa";
import storyimg from "../../../assets/images/story-img.png";

function Story() {
  console.log(" i de active ");
  return (
    <div>
      <section className="px-6 md:px-12 mt-6 grid md:grid-cols-2 gap-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            About Us
          </h1>
          <p className="text-slate-700 max-w-md">
            Blaar was founded with a simple mission: to create lasting change in the lives of individuals and communities. Through education,
            healthcare, youth empowerment, and humanitarian support, we provide
            opportunities that inspire growth and hope. Together with our
            volunteers, partners, and donors, we are building stronger
            communitiesand a brighter future for generations to come.
          </p>
          <button className="mt-6 bg-emerald-700 hover:bg-emerald-800 transition-colors text-white text-sm font-semibold px-6 py-3 rounded-full">
            Learn More
          </button>
        </div>

        <div className="relative">
            <img src={storyimg} alt="Students"  className="rounded-2xl w-full h-65 md:h-72 "/>

        </div>
      </section>
    </div>
  );
}

export default Story;
