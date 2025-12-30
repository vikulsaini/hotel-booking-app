import { useNavigate } from "react-router-dom";
import DashboardNavbar from "../components/DashboardNavbar";

export default function Dashboard() {
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const userName = localStorage.getItem("userName") || "Guest";

  /* ================= CURRENT BOOKING ================= */
  const currentBooking = {
    room: "Deluxe Room (Room 101)",
    dates: "12 Aug – 14 Aug",
    nights: 2,
    price: 5000,
    status: "Confirmed",
  };

  /* ================= ROOMS DATA ================= */
  const rooms = [
    {
      id: 1,
      type: "Deluxe Room",
      price: 2500,
      availableRooms: [101, 102, 103, 104],
      img: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    },
    {
      id: 2,
      type: "Premium Room",
      price: 3500,
      availableRooms: [201, 202, 203],
      img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39",
    },
    {
      id: 3,
      type: "Suite Room",
      price: 5000,
      availableRooms: [301, 302],
      img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    },
  ];

  /* ================= STATS ================= */
  const totalAvailableRooms = rooms.reduce(
    (sum, room) => sum + room.availableRooms.length,
    0
  );

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <>
      <DashboardNavbar />

      <div className="min-h-screen bg-[#f7f6f3] px-4 sm:px-6 pt-24 pb-32">
        <div className="max-w-6xl mx-auto">

          {/* HEADER */}
          <div className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-serif mb-1">
                Welcome, {userName} 👋
              </h1>
              <p className="text-gray-500">
                Manage your bookings and rooms
              </p>
            </div>

            {isLoggedIn && (
              <button
                onClick={logout}
                className="hidden md:block px-4 py-2 border
                           hover:bg-gray-900 hover:text-white transition"
              >
                Logout
              </button>
            )}
          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-10">
            <Stat title="Total Bookings" value="1" />
            <Stat title="Upcoming Stays" value="1" />

            <Stat
              title="Rooms Available"
              value={totalAvailableRooms}
              onClick={() =>
                document
                  .getElementById("available-rooms")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            />

            <Stat title="Total Spent" value="₹5,000" />
          </div>

          {/* MAIN GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* CURRENT BOOKING */}
            <div className="lg:col-span-2 bg-white border shadow-sm p-6">
              <h2 className="text-lg font-semibold mb-4">
                Current Booking
              </h2>

              <div className="grid sm:grid-cols-2 gap-4 text-sm text-gray-600">
                <p><strong>Room:</strong> {currentBooking.room}</p>
                <p><strong>Status:</strong> {currentBooking.status}</p>
                <p><strong>Dates:</strong> {currentBooking.dates}</p>
                <p><strong>Nights:</strong> {currentBooking.nights}</p>
              </div>

              <p className="mt-4 font-semibold text-gray-900">
                Total Paid: ₹{currentBooking.price}
              </p>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => navigate("/booking")}
                  className="px-4 py-2 border
                             hover:bg-gray-900 hover:text-white transition"
                >
                  Change Room
                </button>

                <button
                  className="px-4 py-2 border text-red-600
                             hover:bg-red-600 hover:text-white transition"
                >
                  Cancel Booking
                </button>
              </div>
            </div>

            {/* QUICK ACTIONS */}
            <div className="bg-white border shadow-sm p-6">
              <h2 className="text-lg font-semibold mb-4">
                Quick Actions
              </h2>

              <div className="flex flex-col gap-3">
                <ActionBtn
                  label="Book New Room"
                  onClick={() => navigate("/booking")}
                />
                <ActionBtn
                  label="My Bookings"
                  onClick={() => navigate("/bookings")}
                />
                <ActionBtn
                  label="Settings"
                  onClick={() => navigate("/settings")}
                />
              </div>
            </div>
          </div>

          {/* AVAILABLE ROOMS */}
          <div id="available-rooms" className="mt-14">
            <h2 className="text-xl font-semibold mb-6">
              Available Rooms
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {rooms.map((room) => (
                <div
                  key={room.id}
                  className="bg-white border overflow-hidden
                             shadow-sm hover:shadow-xl transition"
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={room.img}
                      alt={room.type}
                      className="w-full h-full object-cover
                                 hover:scale-105 transition duration-500"
                    />
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-semibold">
                      {room.type}
                    </h3>

                    <p className="text-sm text-gray-500 mb-3">
                      ₹{room.price} / night
                    </p>

                    {/* ROOM NUMBERS */}
                    <div className="flex flex-wrap gap-2">
                      {room.availableRooms.map((roomNo) => (
                        <button
                          key={roomNo}
                          onClick={() =>
                            navigate("/booking", {
                              state: {
                                roomType: room.type,
                                roomNo: roomNo,
                              },
                            })
                          }
                          className="px-3 py-1 text-sm border
                                     hover:bg-gray-900 hover:text-white transition"
                        >
                          Room {roomNo}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

/* ================= COMPONENTS ================= */

function Stat({ title, value, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`bg-white border shadow-sm p-5
                  ${onClick ? "cursor-pointer hover:shadow-md transition" : ""}`}
    >
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-semibold mt-1">{value}</p>
    </div>
  );
}

function ActionBtn({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="py-2 border
                 hover:bg-gray-900 hover:text-white transition"
    >
      {label}
    </button>
  );
}
