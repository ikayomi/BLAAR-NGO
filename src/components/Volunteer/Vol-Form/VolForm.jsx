import React from "react";
import { useState, useEffect, useRef } from "react";
import { FaCheckCircle } from "react-icons/fa";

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


const API_URL = "https://blaar-ngo-backend.onrender.com/api/volunteers/register";


const VolForm = () => {
const [submitted, setSubmitted] = useState(false);
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "Education",
    message: "",
  });

  
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  setError("");
  setLoading(true);

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.message || "Something went wrong. Please try again.");
    }

    setSubmitted(true);
  } catch (error) {
    setError(error.message);
  } finally {
    setLoading(false);
  }
};

  return (
    <div>
      <section id="apply" className="px-6 md:px-12 mt-16 mb-16">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <Reveal>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">
                Apply to Volunteer
              </h2>
              <p className="text-sm text-slate-500 max-w-sm">
                Fill out the form and our team will reach out within a few days
                to discuss next steps and orientation.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-emerald-600 shrink-0" />
                  No experience necessary
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-emerald-600 shrink-0" />
                  Training and orientation provided
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-emerald-600 shrink-0" />
                  Choose a schedule that works for you
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm">
              {submitted ? (
                <div className="text-center py-8">
                  <FaCheckCircle className="text-emerald-600 text-4xl mx-auto mb-4" />
                  <p className="font-semibold text-slate-900 mb-1">
                    Thank you for applying!
                  </p>
                  <p className="text-sm text-slate-500">
                    We've received your application and will be in touch soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-medium text-slate-600 mb-1 block">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-slate-600 mb-1 block">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="jane@email.com"
                        className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-slate-600 mb-1 block">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+234 800 000 0000"
                        className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-slate-600 mb-1 block">
                      Area of Interest
                    </label>
                    <select
                      name="interest"
                      value={form.interest}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 transition-colors bg-white"
                    >
                      <option>Education</option>
                      <option>Healthcare</option>
                      <option>Event Coordination</option>
                      <option>Community Outreach</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-slate-600 mb-1 block">
                      Message (optional)
                    </label>
                    <textarea
                      name="message"
                      rows="3"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us a bit about yourself..."
                      className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 transition-colors resize-none"
                    />
                  </div>

                  {error && (
                    <p className="text-sm text-red-600 text-center">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-emerald-700 hover:bg-emerald-800 transition-colors text-white font-semibold py-3 rounded-full"
                  >
                    {loading ? "Submitting..." : "Submit Application"}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default VolForm;
