import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      {/* NAVBAR */}
      <header className="fixed top-0 w-full z-50 bg-[#b9b7b3] border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="h-18 sm:h-16 flex items-center justify-between">

            {/* LOGO + BRAND */}
            <div
              onClick={() => navigate("/")}
              className="flex items-center gap-3 cursor-pointer py-2"
            >
              {/* DS LOGO */}
              <div className="w-9 h-9 border border-[#e7d3a1] flex items-center justify-center text-sm font-semibold">
                DS
              </div>

              {/* BRAND TEXT */}
              <div className="leading-tight">
                <h1 className="text-sm font-semibold tracking-wide">
                  Days Stay Hotel
                </h1>
                <p className="text-[10px] tracking-widest">
                  ROYAL LUXURY
                </p>
              </div>
            </div>

            {/* DESKTOP NAV */}
            <nav className="hidden md:flex items-center gap-8 text-sm">
              <Link to="/" className="hover:underline">
                Home
              </Link>
              <Link to="/rooms" className="hover:underline">
                Rooms
              </Link>
              <Link to="/login" className="hover:underline">
                Login
              </Link>
              <button className="px-4 py-2 bg-[#e7d3a1]">
                Book Now
              </button>
            </nav>

            {/* MOBILE HAMBURGER */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-3 rounded-md hover:bg-black/10 transition"
              aria-label="Toggle menu"
            >
              <div className="space-y-1.5">
                <span className="block w-6 h-[2px] bg-black"></span>
                <span className="block w-6 h-[2px] bg-black"></span>
                <span className="block w-6 h-[2px] bg-black"></span>
              </div>
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {open && (
          <div className="md:hidden bg-[#b9b7b3] border-t shadow-md animate-slideDown">
            <nav className="flex flex-col px-6 py-6 gap-5 text-sm">
              <Link
                to="/"
                onClick={() => setOpen(false)}
                className="hover:underline"
              >
                Home
              </Link>
              <Link
                to="/rooms"
                onClick={() => setOpen(false)}
                className="hover:underline"
              >
                Rooms
              </Link>
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="hover:underline"
              >
                Login
              </Link>

              <button
                onClick={() => {
                  setOpen(false);
                  navigate("/rooms");
                }}
                className="mt-2 py-2 bg-[#e7d3a1]"
              >
                Book Now
              </button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
