import { useState } from "react";


function Footer() {
    const [email, setEmail] = useState("");
    console.log("footer is active")
  return (
  
    <div>
      <section className="px-6 md:px-12 mt-16 mb-10">
        <div className="bg-emerald-900 rounded-3xl p-8 md:p-12 text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Stay Connected</h2>
          <p className="text-emerald-100/70 text-sm mb-6 max-w-md mx-auto">
            Get the latest updates and inspiring stories straight to your inbox.
          </p>
          <form
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 bg-amber-50 rounded-2x px-5 py-3 text-sm text-slate-900 outline-none"
            />
            <button
              type="submit"
              className="bg-emerald-500 hover:bg-emerald-400 transition-colors text-emerald-950 font-semibold px-6 py-3 rounded-full"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Footer;
