import { useAuth } from "../context/AuthContext";

import heroImg from "../assets/hero.png";
import useReveal from "../hooks/useReveal";
import deluxeImg from "../assets/room-deluxe.jpg";
import executiveImg from "../assets/room-executive.jpg";
import suiteImg from "../assets/room-suite.jpg";
import { useState } from "react";
import BookingModal from "../components/BookingModal";
import { useNavigate } from "react-router-dom";





export default function Home() {
  const [openBooking, setOpenBooking] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();
 const reviews = [
  {
    id: 1,
    name: "Rahul Sharma",
    location: "Delhi, India",
    rating: 5,
    comment:
      "Amazing stay! The room was clean, staff was friendly, and the location was perfect.",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Ananya Verma",
    location: "Mumbai, India",
    rating: 4,
    comment:
      "Very comfortable rooms and great service. Would definitely visit again.",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 3,
    name: "Arjun Singh",
    location: "Chandigarh, India",
    rating: 5,
    comment:
      "Luxury experience at a reasonable price. Highly recommended!",
    img: "https://randomuser.me/api/portraits/men/75.jpg",
  },
];


  return (
    

    <div className="bg-ivory dark:bg-charcoal text-gray-900 dark:text-gray-100">

      {/* ================= HERO ================= */}
      <section
        className="relative min-h-screen flex items-center justify-center px-6 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="absolute inset-0 bg-royalBlue/75"></div>

        <div className="relative z-10 max-w-3xl bg-ivory/95 dark:bg-charcoal/90 backdrop-blur-md p-10 md:p-14 text-center shadow-2xl">
          <h1 className="text-4xl md:text-5xl font-serif text-royalBlue dark:text-white">
            Days Stay Hotel
          </h1>

          <p className="mt-4 text-gray-700 dark:text-gray-300 text-lg">
            Refined comfort, elegant stays, and timeless hospitality
          </p>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
         <button
  onClick={() => {
    if (!user) {
      navigate("/login");
    } else {
      setOpenBooking(true);
    }
  }}
  className="px-8 py-3 bg-champagne text-royalBlue font-semibold hover:opacity-90 transition"
>
  Book Your Stay
</button>


            <button className="px-8 py-3 border border-royalBlue dark:border-gray-300 text-royalBlue dark:text-gray-200 hover:bg-royalBlue hover:text-white transition">
              View Rooms
            </button>
          </div>
        </div>
      </section>

    

    {/* ================= FEATURES ================= */}
<section className="py-20 bg-white dark:bg-[#141c26]">
  <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-8 text-center">
    {[
      "Luxury Rooms",
      "Fine Dining",
      "24/7 Concierge",
      "Free High-Speed Wi-Fi",
    ].map((item) => (
      <div
        key={item}
        className="
          p-8 border border-gray-200 dark:border-gray-700
          bg-white dark:bg-[#141c26]
          shadow-[0_6px_18px_rgba(0,0,0,0.04)]
          transition-all duration-500 ease-out
          hover:-translate-y-1
          hover:shadow-[0_16px_36px_rgba(0,0,0,0.10)]
          hover:border-gray-300 dark:hover:border-gray-500
        "
      >
        <h3 className="font-semibold tracking-wide">
          {item}
        </h3>

        {/* subtle accent */}
        <div className="mx-auto mt-4 h-[2px] w-8 bg-gray-300 transition-all duration-300 hover:w-12" />
      </div>
    ))}
  </div>
</section>


      {/* ================= ROOMS PREVIEW ================= */}
    <RoomsSection />

    
  {/* ================= REVIEWS ================= */}
      <section className="bg-[#f7f6f3] py-16 px-4">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif mb-3">
              What Our Guests Say
            </h2>
            <p className="text-gray-500">
              Real experiences from our happy guests
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="bg-white border p-6
                           shadow-sm hover:shadow-xl
                           transition duration-300
                           hover:-translate-y-1"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={review.img}
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />

                  <div>
                    <h3 className="font-semibold">{review.name}</h3>
                    <p className="text-xs text-gray-500">
                      {review.location}
                    </p>
                  </div>
                </div>

                <div className="flex mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className={`text-sm ${
                        i < review.rating
                          ? "text-yellow-500"
                          : "text-gray-300"
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>

                <p className="text-sm text-gray-600 leading-relaxed">
                  “{review.comment}”
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>


  {/* ================= CTA ================= */}
<section className="py-32 px-6 bg-[#faf9f6]">
  <div className="max-w-3xl mx-auto text-center">

    <span className="block text-xs tracking-[0.4em] text-gray-500 uppercase mb-6">
      Ready When You Are
    </span>

    <h2 className="text-3xl md:text-4xl font-serif text-gray-900 leading-tight">
      Begin Your Stay<br className="hidden sm:block" />
      at Days Stay Hotel
    </h2>

    <p className="mt-6 text-gray-700 leading-relaxed text-lg">
      Whether you’re traveling for leisure or business,
      enjoy a refined stay crafted around comfort and care.
    </p>

    <div className="mt-12">
     <button
  onClick={() => setOpenBooking(true)}
  className="px-8 py-3 bg-champagne text-royalBlue font-semibold hover:opacity-90 transition"
>
  Book Your Stay
</button>

    </div>
 
  </div>
</section>


      {/* ================= FOOTER ================= */}
    <AboutSection />
      <Footer />
      {/* ================= BOOKING MODAL ================= */}
<BookingModal
  isOpen={openBooking}
  onClose={() => setOpenBooking(false)}
/>

    </div>
  );
}

/* ================= ABOUT COMPONENT ================= */
function AboutSection() {
  const [ref, visible] = useReveal();

  return (
    <section
      ref={ref}
      className={`relative py-32 px-6 transition-all duration-1000 ease-out
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}
      `}
    >
      {/* Soft luxury background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f4f1ec] via-[#f7f6f3] to-[#f4f1ec]" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-24 items-center">

        {/* TEXT */}
        <div>
          <span className="block text-xs tracking-[0.4em] text-gray-500 uppercase mb-4">
            About Days Stay
          </span>

          <h2 className="text-3xl md:text-4xl font-serif text-gray-900 leading-tight">
            Crafted for Comfort,<br />
            Defined by Elegance
          </h2>

          <p className="mt-6 text-gray-700 leading-relaxed text-lg">
            Days Stay Hotel is a thoughtfully designed 4-star destination
            where modern comfort meets timeless hospitality.
          </p>

          <p className="mt-4 text-gray-700 leading-relaxed text-lg">
            Every detail — from room design to guest service — is curated
            to offer a calm, refined, and memorable stay experience.
          </p>
        </div>

        {/* CARDS / STATS */}
        <div className="grid grid-cols-2 gap-10">
          {[
            { value: "50+", label: "Well-Appointed Rooms" },
            { value: "4★", label: "Guest Rating" },
            { value: "24/7", label: "Personalized Service" },
            { value: "100%", label: "Comfort Commitment" },
          ].map((item) => (
            <div
              key={item.label}
              className="
                group p-12 bg-white border border-gray-200
                shadow-[0_8px_24px_rgba(0,0,0,0.04)]
                transition-all duration-500 ease-out
                hover:-translate-y-1
                hover:shadow-[0_18px_45px_rgba(0,0,0,0.10)]
                hover:border-gray-300
              "
            >
              <h3 className="text-4xl font-serif text-gray-900 transition-colors duration-300 group-hover:text-gray-800">
                {item.value}
              </h3>

              <p className="mt-3 text-xs tracking-[0.25em] text-gray-600 uppercase">
                {item.label}
              </p>

              {/* subtle underline accent */}
              <div className="mt-4 h-[2px] w-10 bg-gray-200 transition-all duration-300 group-hover:w-16 group-hover:bg-gray-300" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

function FeaturesSection() {
  const [ref, visible] = useReveal();

  const features = [
    {
      title: "Luxury Rooms",
      desc: "Elegantly designed rooms offering comfort, privacy, and calm.",
    },
    {
      title: "Fine Dining",
      desc: "Curated dining experience with refined flavors and ambiance.",
    },
    {
      title: "24/7 Concierge",
      desc: "Personalized assistance whenever you need it.",
    },
    {
      title: "High-Speed Wi-Fi",
      desc: "Seamless connectivity for work and leisure.",
    },
  ];

  return (
    <section
      ref={ref}
      className={`py-32 px-6 transition-all duration-1000 ease-out
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}
      `}
    >
      {/* Soft background */}
      <div className="absolute inset-0 bg-[#faf9f6]" />

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">
          <span className="block text-xs tracking-[0.4em] text-gray-500 uppercase mb-4">
            Our Services
          </span>

          <h2 className="text-3xl md:text-4xl font-serif text-gray-900">
            Designed for Your Comfort
          </h2>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-4 gap-10">
          {features.map((item) => (
            <div
              key={item.title}
              className="
                group p-10 bg-white border border-gray-200
                shadow-[0_8px_24px_rgba(0,0,0,0.04)]
                transition-all duration-500 ease-out
                hover:-translate-y-1
                hover:shadow-[0_18px_45px_rgba(0,0,0,0.10)]
                hover:border-gray-300
              "
            >
              {/* Accent */}
              <div className="h-1 w-8 bg-gray-200 mb-6 transition-all duration-300 group-hover:w-12 group-hover:bg-gray-300" />

              <h3 className="text-lg font-serif text-gray-900">
                {item.title}
              </h3>

              <p className="mt-4 text-gray-600 leading-relaxed text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}


function RoomsSection() {
  const [ref, visible] = useReveal();

  const rooms = [
    {
      name: "Deluxe Room",
      price: "₹3,500",
      desc: "Comfortable and elegant room for a relaxing stay.",
      img: deluxeImg,
    },
    {
      name: "Executive Room",
      price: "₹4,500",
      desc: "Ideal for business travelers with premium amenities.",
      img: executiveImg,
    },
    {
      name: "Royal Suite",
      price: "₹6,500",
      desc: "Spacious suite offering the ultimate luxury experience.",
      img: suiteImg,
    },
  ];

  return (
    <section
      ref={ref}
      className={`relative py-32 px-6 transition-all duration-1000 ease-out
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}
      `}
    >
      {/* Same background as About */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f4f1ec] via-[#f7f6f3] to-[#f4f1ec]" />

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">
          <span className="block text-xs tracking-[0.4em] text-gray-500 uppercase mb-4">
            Our Rooms
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-gray-900">
            Signature Accommodations
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-12">
          {rooms.map((room, index) => (
            <div
              key={room.name}
              style={{ transitionDelay: `${index * 120}ms` }}
              className="
                group relative overflow-hidden
                bg-white/90 backdrop-blur
                border border-gray-200
                shadow-[0_10px_28px_rgba(0,0,0,0.05)]
                transition-all duration-500 ease-out
                hover:-translate-y-2
                hover:shadow-[0_24px_55px_rgba(0,0,0,0.12)]
              "
            >
              {/* IMAGE (soft reveal on hover) */}
              <div
  className="
    absolute inset-0
    opacity-100 md:opacity-0 md:group-hover:opacity-100
    transition-all duration-1000 ease-out
  "
>

                <img
                  src={room.img}
                  alt={room.name}
                  className="
                    w-full h-full object-cover
                    scale-105 group-hover:scale-100
                    transition-transform duration-1000 ease-out
                  "
                />
                {/* Light overlay for readability */}
                <div className="absolute inset-0 bg-white/45 md:bg-white/35 backdrop-blur-[1px]" />


              </div>

              {/* CONTENT (always visible) */}
             <div className="relative z-10 p-8 md:p-12 text-gray-900">

                {/* Accent line */}
                <div className="mb-6 h-[2px] w-10 bg-gray-300 transition-all duration-300 group-hover:w-16" />

                <h3 className="text-xl font-serif">
                  {room.name}
                </h3>

                <p className="mt-4 text-gray-700 leading-relaxed">
                  {room.desc}
                </p>

                <div className="mt-10 flex items-center justify-between">
                  <span className="text-lg font-semibold text-gray-900">
                    {room.price}
                    <span className="text-sm text-gray-500"> / night</span>
                  </span>

                  <button
                    className="
                      px-5 py-2 border border-gray-900 text-gray-900
                      transition-all duration-300
                      hover:bg-gray-900 hover:text-white
                    "
                  >
                    View Details
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}



/* ================= FOOTER ================= */
function Footer() {
  const [ref, visible] = useReveal();

  return (
    <footer
      ref={ref}
      className={`
        bg-white dark:bg-[#141c26]
        border-t border-gray-200 dark:border-gray-700
        transition-all duration-1000 ease-out
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
      `}
    >
      <div className="max-w-6xl mx-auto px-6 py-20">

        {/* Top Section */}
        <div className="grid md:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <h3
              className="
                group relative w-fit
                text-xl font-serif text-gray-900 dark:text-gray-100
                transition-all duration-300
                hover:translate-x-1
              "
            >
              Days Stay Hotel
              <span
                className="
                  absolute left-0 -bottom-1
                  h-[2px] w-0 bg-gray-300
                  transition-all duration-300
                  group-hover:w-full
                "
              />
            </h3>

            <p className="mt-6 text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
              A refined 4-star hotel offering comfort, elegance, and
              personalized hospitality for every guest.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-6">
              Explore
            </h4>

            <ul className="space-y-3 text-sm text-gray-700 dark:text-gray-400">
              {["Home", "Rooms", "About Us", "Contact"].map((item) => (
                <li
                  key={item}
                  className="
                    group relative w-fit cursor-pointer
                    transition-all duration-300
                    hover:text-gray-900 dark:hover:text-white
                    hover:translate-x-1
                  "
                >
                  {item}
                  <span
                    className="
                      absolute left-0 -bottom-1
                      h-[1px] w-0 bg-gray-400
                      transition-all duration-300
                      group-hover:w-full
                    "
                  />
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-6">
              Services
            </h4>

            <ul className="space-y-3 text-sm text-gray-700 dark:text-gray-400">
              {["Luxury Rooms", "Fine Dining", "24/7 Concierge", "Free Wi-Fi"].map(
                (item) => (
                  <li
                    key={item}
                    className="
                      transition-all duration-300
                      hover:translate-x-1
                      hover:text-gray-900 dark:hover:text-white
                    "
                  >
                    {item}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-6">
              Contact
            </h4>

            <ul className="space-y-3 text-sm text-gray-700 dark:text-gray-400">
              <li className="transition-all hover:translate-x-1">📍 Days Stay Hotel, India</li>
              <li className="transition-all hover:translate-x-1">📞 +91 90000 00000</li>
              <li className="transition-all hover:translate-x-1">
                ✉️ info@daysstayhotel.com
              </li>
            </ul>
            <a
  href="https://www.google.com/maps/dir/?api=1&destination=Connaught+Place+New+Delhi"
  target="_blank"
  rel="noreferrer"
  className="
    inline-block mt-6 px-5 py-2
    border border-gray-300 dark:border-gray-600
    text-sm text-gray-700 dark:text-gray-300
    transition-all duration-300
    hover:bg-gray-900 hover:text-white
    hover:translate-x-1
  "
>
  🧭 Get Directions
</a>

          </div>

        </div>

        {/* Divider */}
        <div className="my-16 h-[1px] bg-gray-200 dark:bg-gray-700" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between text-sm text-gray-500 dark:text-gray-400 gap-6">

          <p className="transition-colors duration-300 hover:text-gray-900 dark:hover:text-white">
            © {new Date().getFullYear()} Days Stay Hotel. All rights reserved.
          </p>

          <div className="flex gap-8">
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <span
                key={item}
                className="
                  group relative cursor-pointer
                  transition-all duration-300
                  hover:text-gray-900 dark:hover:text-white
                "
              >
                {item}
                <span
                  className="
                    absolute left-0 -bottom-1
                    h-[1px] w-0 bg-gray-400
                    transition-all duration-300
                    group-hover:w-full
                  "
                />
              </span>
            ))}
          </div>

        </div>

      </div>
    </footer>
    
  );
}

{/* ================= BOOKING MODAL ================= */}
