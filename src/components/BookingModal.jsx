export default function BookingModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">

      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="
        relative z-10 w-full max-w-lg
        bg-white dark:bg-[#141c26]
        p-8 md:p-10
        shadow-2xl
      ">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-serif text-gray-900 dark:text-white">
            Book Your Stay
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-900 dark:hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form className="space-y-6">

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">
                Check-in
              </label>
              <input
                type="date"
                className="w-full border border-gray-300 dark:border-gray-700 bg-transparent px-3 py-2 text-sm focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">
                Check-out
              </label>
              <input
                type="date"
                className="w-full border border-gray-300 dark:border-gray-700 bg-transparent px-3 py-2 text-sm focus:outline-none"
              />
            </div>
          </div>

          {/* Guests */}
          <div>
            <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">
              Guests
            </label>
            <select className="w-full border border-gray-300 dark:border-gray-700 bg-transparent px-3 py-2 text-sm focus:outline-none">
              <option>1 Guest</option>
              <option>2 Guests</option>
              <option>3 Guests</option>
              <option>4 Guests</option>
            </select>
          </div>

          {/* Room Type */}
          <div>
            <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">
              Room Type
            </label>
            <select className="w-full border border-gray-300 dark:border-gray-700 bg-transparent px-3 py-2 text-sm focus:outline-none">
              <option>Deluxe Room</option>
              <option>Executive Room</option>
              <option>Royal Suite</option>
            </select>
          </div>

          {/* Action */}
          <button
            type="button"
            className="
              w-full mt-6
              py-3
              border border-gray-900 dark:border-gray-200
              text-gray-900 dark:text-white
              transition-all duration-300
              hover:bg-gray-900 hover:text-white
              dark:hover:bg-white dark:hover:text-black
            "
          >
            Check Availability
          </button>

        </form>

      </div>
    </div>
  );
}
