import HeroImg from "../../../assets/images/Hero.jpg";
import { Link } from "react-router-dom";
import { FaPlay } from "react-icons/fa";

function Hero() {
  return (
    <section className="px-3 md:px-5 mt-5 ">
      <div
        className="relative overflow-hidden  min-h-162.5 bg-cover bg-center"
        style={{
          backgroundImage: `
            linear-gradient(
                rgba(0, 0, 0, 0.95),
                rgba(0, 0, 0, 0.6)
            ),
            url(${HeroImg})
          `,
        }}
      >
        <div className="flex min-h-162.5 items-center px-8 md:px-16">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight text-white">
              Empowering Lives,
              <br />
              <span className="text-emerald-400">Creating Leaders</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg text-emerald-100">
              We support communities through education, healthcare, youth
              empowerment, and sustainable development.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <button className="rounded-full bg-emerald-500 px-7 py-3 font-semibold text-white transition hover:bg-emerald-600">
                Get Involved
              </button>

              <Link
                to="/donate"
                className="inline-block rounded-full border border-white/40 bg-white/10 px-7 py-3 font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                Donate Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
