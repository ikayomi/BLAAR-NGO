import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { FaBars, FaLeaf, FaTimes } from "react-icons/fa";

function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Impact", path: "/impact" },
    { name: "Program", path: "/program" },
    { name: "Volunteer", path: "/volunteer" },
  ];

  return (
    <>
      <header className="flex items-center justify-between px-6 md:px-12 py-3 shadow-xl/20">
        {/* Logo */}
        <div className="flex items-center gap-2 font-bold text-lg text-slate-900">
          <FaLeaf className="text-emerald-600" />
          BLAAR
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                isActive
                  ? "text-emerald-700 font-semibold"
                  : "text-slate-600 hover:text-emerald-700 transition-colors"
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Button */}
        <div className="hidden md:flex items-center">
          <Link
            to="/donate"
            onClick={() => setOpen(false)}
            className="bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold px-5 py-2.5 rounded-full w-fit"
          >
            Donate
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-slate-900"
          onClick={() => setOpen(true)}
        >
          <FaBars size={22} />
        </button>
      </header>

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/20 z-40 transition-opacity duration-300 md:hidden ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setOpen(false)}
      />

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-3/4 max-w-xs bg-white z-50 shadow-xl transform transition-transform duration-300 ease-in-out md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end p-5">
          <button onClick={() => setOpen(false)}>
            <FaTimes size={22} />
          </button>
        </div>

        <div className="flex flex-col gap-6 px-8 text-base font-medium">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? "text-emerald-700 font-semibold"
                  : "text-slate-700 hover:text-emerald-700 transition-colors"
              }
            >
              {item.name}
            </NavLink>
          ))}

          <Link
            to="/donate"
            className="inline-block bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold px-5 py-2.5 rounded-full w-fit transition-colors"
          >
            Donate
          </Link>
        </div>
      </div>
    </>
  );
}

export default Navbar;
