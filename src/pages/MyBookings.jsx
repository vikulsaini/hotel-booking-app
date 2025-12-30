import { useNavigate } from "react-router-dom";
import DashboardNavbar from "../components/DashboardNavbar";

export default function MyBookings() {
  const navigate = useNavigate();

  // DEMO BOOKINGS DATA (replace with Firebase later)
  const bookings = [
    {
      id: 1,
      room: "Deluxe Room",
      dates: "12 Aug – 14 Aug",
      nights: 2,
      price: 5000,
      status: "Confirmed",
      img: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    },
    {
      id: 2,
      room: "Premium Room",
      dates: "02 Sep – 05 Sep",
      nights: 3,
      price: 10500,
      status: "Completed",
      img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39",
    },
  ];

  return (
    <>
      <DashboardNavbar />

      <div className="min-h-screen bg-[#f7f6f3] px-4 sm:px-6 pt-24 pb-32">
        <div className="max-w-6xl mx-auto">

          {/* HEADER */}
          <div className="mb-8">
            <h1 className="text-3xl font-serif mb-1">
              My Bookings
            </h1>
            <p className="text-gray-500">
              View and manage your hotel bookings
            </p>
          </div>

          {/* EMPTY STATE */}
          {bookings.length === 0 ? (
            <div className="bg-white border p-10 text-center">
              <p className="text-gray-600 mb-4">
                You have no bookings yet
              </p>
              <button
                onClick={() => navigate("/rooms")}
                className="px-6 py-2 border hover:bg-gray-900 hover:text-white transition"
              >
                Book a Room
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-white border overflow-hidden
                             shadow-sm hover:shadow-xl transition duration-300"
                >
                  {/* IMAGE */}
                  <div className="h-48 overflow-hidden">
                    <img
                      src={booking.img}
                      alt={booking.room}
                      className="w-full h-full object-cover
                                 hover:scale-105 transition duration-500"
                    />
                  </div>

                  {/* CONTENT */}
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <h2 className="text-lg font-semibold">
                        {booking.room}
                      </h2>

                      <StatusBadge status={booking.status} />
                    </div>

                    <div className="text-sm text-gray-600 space-y-1 mb-4">
                      <p><strong>Dates:</strong> {booking.dates}</p>
                      <p><strong>Nights:</strong> {booking.nights}</p>
                      <p className="font-semibold text-gray-900">
                        Total Paid: ₹{booking.price}
                      </p>
                    </div>

                    {/* ACTIONS */}
                    <div className="flex gap-3">
                      <button
                        className="flex-1 py-2 border
                                   hover:bg-gray-900 hover:text-white transition"
                      >
                        View Details
                      </button>

                      {booking.status === "Confirmed" && (
                        <button
                          className="flex-1 py-2 border text-red-600
                                     hover:bg-red-600 hover:text-white transition"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </>
  );
}

/* STATUS BADGE */

function StatusBadge({ status }) {
  const styles = {
    Confirmed: "bg-green-100 text-green-700",
    Completed: "bg-gray-200 text-gray-700",
    Cancelled: "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`text-xs px-3 py-1 rounded-full font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
}
