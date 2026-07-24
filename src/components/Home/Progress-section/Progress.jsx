import {
  FaChild,
  FaMapMarkerAlt,
  FaUsers,
  FaHandHoldingHeart,
} from "react-icons/fa";

function Progress() {
  const stats = [
    { icon: <FaChild />, value: "12,450", label: "Children Reached" },
    { icon: <FaMapMarkerAlt />, value: "85", label: "Communities" },
    { icon: <FaUsers />, value: "320", label: "Volunteers" },
    {
      icon: <FaHandHoldingHeart />,
      value: "$98,750",
      label: "Donations Raised",
    },
  ];

  return (
    <div>
      <div className="px-6 md:px-12 mt-16 md:mt-10">
        <div className="grid grid-cols-2 place-items-center md:grid-cols-4 gap-6  max-w-5xl">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-lg shrink-0">
                {s.icon}
              </span>

              <div>
                <p className="font-bold text-slate-900 text-lg leading-tight">
                  {s.value}
                </p>
                <p className="text-xs text-slate-500">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
export default Progress;
