import { FaFacebookF, FaInstagram, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaLeaf } from "react-icons/fa";


function Cta() {
    console.log("cta is active")
  return (
    <footer className="bg-[#0b1b13] text-gray-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
                  <FaLeaf className="text-white text-lg" />
                    BLAAR
            </div>

            <p className="mt-4 text-sm leading-7 text-gray-400">
              Empowering lives, creating leaders and building stronger
              communities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="hover:text-emerald-400 transition">
                  About Us
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-emerald-400 transition">
                  Programs
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-emerald-400 transition">
                  Volunteer
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-emerald-400 transition">
                  News & Blog
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-emerald-400 transition">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-white font-semibold mb-5">
              Programs
            </h3>

            <ul className="space-y-3 text-sm">
              <li>Education</li>
              <li>Healthcare</li>
              <li>Youth Empowerment</li>
              <li>Women Empowerment</li>
              <li>Community Development</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-5">
              Contact Us
            </h3>

            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <FaEnvelope className="text-emerald-400 mt-1" />
                <span>alayodavid28@gmail.com</span>
              </li>

              <li className="flex items-start gap-3">
                <FaPhoneAlt className="text-emerald-400 mt-1" />
                <span>+234 814 130 5234</span>
              </li>

              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-emerald-400 mt-1" />
                <span>Owerri, Imo State, Nigeria</span>
              </li>
            </ul>

            <div className="flex gap-3 mt-6">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-emerald-900 flex items-center justify-center hover:bg-emerald-500 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-9 h-9 rounded-full bg-emerald-900 flex items-center justify-center hover:bg-emerald-500 transition"
              >
                <FaInstagram />
              </a>
            </div>
          </div>

        
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© 2026 BLAAR. All rights reserved.</p>

          <div className="flex gap-6">
            <a href="#" className="hover:text-emerald-400 transition">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-emerald-400 transition">
              Terms of Use
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Cta;