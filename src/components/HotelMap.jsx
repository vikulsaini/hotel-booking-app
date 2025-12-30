export default function HotelMap() {
  return (
    <section className="bg-white py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl font-serif text-center mb-4">
          Our Location
        </h2>

        <p className="text-center text-gray-500 mb-10">
          Find us easily and plan your stay with confidence
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

          {/* MAP */}
          <div className="w-full h-[300px] sm:h-[350px] border">
            <iframe
              title="Hotel Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.128809168351!2d77.216721!3d28.632808!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd37e68f6e7f%3A0xbc5f8d9b3db1c2b7!2sConnaught%20Place!5e0!3m2!1sen!2sin!4v1700000000000"
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* ADDRESS */}
          <div>
            <h3 className="text-xl font-semibold mb-2">
              Days Stay Hotel
            </h3>

            <p className="text-gray-600 mb-4">
              Connaught Place,<br />
              New Delhi, India
            </p>

            <a
              href="https://www.google.com/maps/place/Connaught+Place,+New+Delhi"
              target="_blank"
              rel="noreferrer"
              className="inline-block px-5 py-2 border border-gray-900
                         hover:bg-gray-900 hover:text-white transition"
            >
              Open in Google Maps
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
