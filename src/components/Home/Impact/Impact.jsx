import { Link } from "react-router-dom";
import { FaArrowRight, FaLeaf, FaUsers } from "react-icons/fa";
import { HiOutlineNewspaper } from "react-icons/hi2";

function Impact() {
  console.log("Progress rendered");

  const cards = [
    {
      icon: <FaLeaf className="text-2xl" />,
      title: "Our Programs",
      desc: "We focus on programs that create lasting impact.",
      cta: "Explore Programs",
      path: "/program",
      style: "bg-emerald-800 text-white",
    },
    {
      icon: <FaUsers className="text-2xl" />,
      title: "Volunteer With Us",
      desc: "Join our attentive volunteers and make a difference.",
      cta: "Join Now",
      path: "/volunteer",
      style: "bg-white text-slate-900",
    },
  ];

  return (
    <div>
      <section className="px-6 md:px-12 mt-10 grid md:grid-cols-3 gap-5">
        {cards.map((c) => (
          <div
            key={c.title}
            className={`${c.style} rounded-1xl p-6 flex flex-col justify-between shadow-sm`}
          >
            <div>
              <span
                className={`inline-flex mb-4 ${
                  c.style.includes("emerald")
                    ? "text-emerald-300"
                    : "text-emerald-700"
                }`}
              >
                {c.icon}
              </span>
              <p className="font-bold text-lg mb-1">{c.title}</p>
              <p
                className={`text-sm ${
                  c.style.includes("emerald")
                    ? "text-emerald-100/70"
                    : "text-slate-500"
                }`}
              >
                {c.desc}
              </p>
            </div>
            <Link
              to={c.path}
              className={`inline-flex items-center gap-2 text-sm font-semibold mt-6 transition-all hover:gap-3 ${
                c.style.includes("emerald")
                  ? "text-emerald-300"
                  : "text-emerald-700"
              }`}
            >
              {c.cta}
              <FaArrowRight className="text-xs" />
            </Link>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Impact;
