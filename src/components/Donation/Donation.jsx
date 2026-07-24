import React from "react";
import { useState, useEffect, useRef } from "react";
import Cta from "../../components/Home/Cta/Cta";
import {
  FaLeaf,
  FaSearch,
  FaBars,
  FaTimes,
  FaHeart,
  FaShieldAlt,
  FaChild,
  FaBookOpen,
  FaHeartbeat,
  FaLock,
  FaCheckCircle,
  FaCreditCard,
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
const API_URL = "https://blaar-ngo-backend.onrender.com/api/donate/create";

const Donation = () => {
  console.log("Donate is active");

  const [frequency, setFrequency] = useState("once");
  const [amount, setAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState("");
  const [form, setForm] = useState({ name: "", email: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const presetAmounts = [25000, 50000, 100000, 250000];

  const impact = [
    {
      icon: <FaChild />,
      amount: " ₦20,000",
      desc: "Fe eds a child for two weeks",
    },
    {
      icon: <FaBookOpen />,
      amount: "₦150,000",
      desc: "Provides school supplies for a term",
    },
    {
      icon: <FaHeartbeat />,
      amount: " ₦240,000",
      desc: "Covers a family's healthcare visit",
    },
    {
      icon: <FaHeart />,
      amount: " ₦350,000",
      desc: "Sponsors a child's education for a month",
    },
  ];

  const allocation = [
    { label: "Programs", percent: 80 },
    { label: "Fundraising", percent: 12 },
    { label: "Administration", percent: 8 },
  ];

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAmountClick = (val) => {
    setAmount(val);
    setCustomAmount("");
  };

  const handleCustomChange = (e) => {
    setCustomAmount(e.target.value);
    setAmount(null);
  };

  const finalAmount = customAmount || amount || 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!finalAmount || Number(finalAmount) <= 0) {
      setError("Please select or enter a donation amount.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          amount: Number(finalAmount),
          frequency,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(
          data.message || "Something went wrong. Please try again.",
        );
      }

      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="px-6 md:px-12 mt-4">
        <Reveal>
          <div className="bg-emerald-950 rounded-3xl overflow-hidden p-8 md:p-16 text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight max-w-2xl mx-auto">
              Your Gift <span className="text-emerald-400">Changes Lives</span>
            </h1>
            <p className="text-emerald-100/80 mt-4 max-w-lg mx-auto text-sm md:text-base">
              Every donation, big or small, helps us provide education,
              healthcare, and hope to children and families who need it most.
            </p>
            <a
              href="#donate-form"
              className="inline-block mt-7 bg-emerald-500 hover:bg-emerald-600 transition-colors text-emerald-950 font-semibold px-6 py-3 rounded-full"
            >
              Donate Now
            </a>
          </div>
        </Reveal>
      </section>

      {/* What your donation does */}
      <section className="px-6 md:px-12 mt-14">
        <Reveal>
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-1">
            What Your Donation Provides
          </h2>
          <p className="text-sm text-slate-500 text-center mb-8">
            See the direct impact of your generosity
          </p>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {impact.map((item, i) => (
            <Reveal key={item.desc} delay={i * 110}>
              <div className="bg-white rounded-2xl p-6 shadow-sm h-full text-center">
                <span className="inline-flex w-11 h-11 rounded-full bg-emerald-100 text-emerald-700 items-center justify-center text-lg mb-3">
                  {item.icon}
                </span>
                <p className="font-bold text-slate-900 text-lg">
                  {item.amount}
                </p>
                <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Donation form + allocation */}
      <section id="donate-form" className="px-6 md:px-12 mt-16 mb-16">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Form */}
          <Reveal>
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm">
              {submitted ? (
                <div className="text-center py-10">
                  <FaCheckCircle className="text-emerald-600 text-4xl mx-auto mb-4" />
                  <p className="font-semibold text-slate-900 mb-1">
                    Thank you for your generosity!
                  </p>
                  <p className="text-sm text-slate-500">
                    Your {frequency === "monthly" ? "monthly" : "one-time"}{" "}
                    donation of ₦{finalAmount} means the world to us.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Frequency toggle */}
                  <div className="flex rounded-full bg-stone-100 p-1 w-fit">
                    {["once", "monthly"].map((f) => (
                      <button
                        type="button"
                        key={f}
                        onClick={() => setFrequency(f)}
                        className={`px-5 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                          frequency === f
                            ? "bg-emerald-700 text-white"
                            : "text-slate-500"
                        }`}
                      >
                        {f === "once" ? "Give Once" : "Monthly"}
                      </button>
                    ))}
                  </div>

                  {/* Amount selection */}
                  <div>
                    <label className="text-xs font-medium text-slate-600 mb-2 block">
                      Select Amount
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {presetAmounts.map((val) => (
                        <button
                          type="button"
                          key={val}
                          onClick={() => handleAmountClick(val)}
                          className={`py-2.5 rounded-lg text-sm font-semibold border transition-colors duration-300 ${
                            amount === val && !customAmount
                              ? "bg-emerald-700 text-white border-emerald-700"
                              : "border-slate-200 text-slate-600 hover:border-emerald-400"
                          }`}
                        >
                          ₦{val}
                        </button>
                      ))}
                    </div>
                    <input
                      type="number"
                      min="1"
                      placeholder="Custom amount"
                      value={customAmount}
                      onChange={handleCustomChange}
                      className="w-full mt-3 rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-slate-600 mb-1 block">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleFormChange}
                        placeholder="Jane Doe"
                        className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-slate-600 mb-1 block">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleFormChange}
                        placeholder="jane@email.com"
                        className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                  </div>

                  {error && (
                    <p className="text-sm text-red-600 text-center">{error}</p>
                  )}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 transition-colors text-white font-semibold py-3 rounded-full"
                  >
                    <FaCreditCard />
                    {loading
                      ? "Processing..."
                      : `Donate ₦${finalAmount || 0} ${
                          frequency === "monthly" ? " / month" : ""
                        }`}
                  </button>

                  <p className="flex items-center justify-center gap-2 text-xs text-slate-400">
                    <FaLock /> Secure, encrypted payment
                  </p>
                </form>
              )}
            </div>
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={100}>
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm">
                <p className="font-semibold text-slate-900 mb-5">
                  Where Your Money Goes
                </p>
                <div className="space-y-4">
                  {allocation.map((a) => (
                    <div key={a.label}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="text-slate-600">{a.label}</span>
                        <span className="font-semibold text-slate-900">
                          {a.percent}%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-emerald-50 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-emerald-600"
                          style={{ width: `${a.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="bg-emerald-950 rounded-2xl p-6 md:p-8 flex items-start gap-4">
                <span className="w-11 h-11 rounded-full bg-white/10 text-emerald-300 flex items-center justify-center text-lg shrink-0">
                  <FaShieldAlt />
                </span>
                <div>
                  <p className="text-white font-semibold mb-1">
                    Trusted & Transparent
                  </p>
                  <p className="text-emerald-100/70 text-sm">
                    BLAAR is a registered nonprofit. We publish annual reports
                    so you always know how your donation is used.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Cta />
    </div>
  );
};

export default Donation;
