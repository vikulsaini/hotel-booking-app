import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import DashboardNavbar from "../components/DashboardNavbar";

export default function Booking() {
  const navigate = useNavigate();
  const location = useLocation();

  /* ================= ROOM DATA ================= */
  const rooms = [
    {
      type: "Deluxe Room",
      price: 2500,
      roomNumbers: [101, 102, 103, 104],
    },
    {
      type: "Premium Room",
      price: 3500,
      roomNumbers: [201, 202, 203],
    },
    {
      type: "Suite Room",
      price: 5000,
      roomNumbers: [301, 302],
    },
  ];

  /* ================= PRESELECTED ================= */
  const preRoomType = location.state?.roomType || "";
  const preRoomNo = location.state?.roomNo || "";

  const isRoomPreSelected = Boolean(preRoomType && preRoomNo);

  /* ================= STATE ================= */
  const [roomType, setRoomType] = useState(preRoomType);
  const [roomNo, setRoomNo] = useState(preRoomNo);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [nights, setNights] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  /* ================= AUTO ROOM NO (ONLY IF NOT PRESELECTED) ================= */
  useEffect(() => {
    if (isRoomPreSelected || !roomType) return;

    const selected = rooms.find((r) => r.type === roomType);
    if (selected) {
      setRoomNo(selected.roomNumbers[0]);
    }
  }, [roomType]);

  /* ================= PRICE CALC ================= */
  useEffect(() => {
    if (!roomType || !checkIn || !checkOut) {
      setTotalPrice(0);
      setNights(0);
      return;
    }

    const selectedRoom = rooms.find((r) => r.type === roomType);
    if (!selectedRoom) return;

    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = (end - start) / (1000 * 60 * 60 * 24);

    if (diff > 0) {
      setNights(diff);
      setTotalPrice(diff * selectedRoom.price);
    } else {
      setTotalPrice(0);
      setNights(0);
    }
  }, [roomType, checkIn, checkOut]);

  /* ================= CONFIRM ================= */
  const handleConfirm = () => {
    alert(
      `Booking Confirmed!\n\nRoom: ${roomType} (Room ${roomNo})\nGuests: ${adults} Adults, ${children} Children\nNights: ${nights}\nTotal: ₹${totalPrice}`
    );
    navigate("/dashboard");
  };

  return (
    <>
      <DashboardNavbar />

      <div className="min-h-screen bg-[#f7f6f3] px-4 sm:px-6 pt-24 pb-32">
        <div className="max-w-3xl mx-auto bg-white border shadow-sm p-8">

          <h1 className="text-3xl font-serif mb-6">
            Book Your Stay
          </h1>

          {/* ================= ROOM TYPE ================= */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">
              Room Type
            </label>

            <select
              value={roomType}
              disabled={isRoomPreSelected}
              onChange={(e) => {
                setRoomType(e.target.value);
                setRoomNo("");
              }}
              className={`w-full border px-4 py-2
                ${isRoomPreSelected ? "bg-gray-100 cursor-not-allowed" : ""}`}
            >
              <option value="">Select Room Type</option>
              {rooms.map((room) => (
                <option key={room.type} value={room.type}>
                  {room.type} — ₹{room.price}/night
                </option>
              ))}
            </select>

            {isRoomPreSelected && (
              <p className="text-xs text-gray-500 mt-1">
                Room type is fixed because you selected a specific room.
              </p>
            )}
          </div>

          {/* ================= ROOM NUMBER ================= */}
          {roomType && (
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">
                Room Number
              </label>

              <input
                type="text"
                value={roomNo}
                readOnly
                className="w-full border px-4 py-2 bg-gray-100"
              />
            </div>
          )}

          {/* ================= DATES ================= */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Check-in
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full border px-4 py-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Check-out
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full border px-4 py-2"
              />
            </div>
          </div>

          {/* ================= GUESTS ================= */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Adults
              </label>
              <input
                type="number"
                min="1"
                value={adults}
                onChange={(e) => setAdults(Number(e.target.value))}
                className="w-full border px-4 py-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Children
              </label>
              <input
                type="number"
                min="0"
                value={children}
                onChange={(e) => setChildren(Number(e.target.value))}
                className="w-full border px-4 py-2"
              />
            </div>
          </div>

          {/* ================= SUMMARY ================= */}
          {roomType && nights > 0 && (
            <div className="mb-6 bg-gray-50 border p-4">
              <p className="text-sm text-gray-600">
                Booking Summary
              </p>

              <p><strong>Room:</strong> {roomType} (Room {roomNo})</p>
              <p><strong>Guests:</strong> {adults} Adults, {children} Children</p>
              <p><strong>Nights:</strong> {nights}</p>

              <p className="mt-3 text-2xl font-semibold">
                ₹{totalPrice}
              </p>
            </div>
          )}

          {/* ================= ACTIONS ================= */}
          <div className="flex gap-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="flex-1 py-2 border hover:bg-gray-100 transition"
            >
              Cancel
            </button>

            <button
              onClick={handleConfirm}
              disabled={!totalPrice}
              className="flex-1 py-2 bg-gray-900 text-white
                         hover:opacity-90 transition
                         disabled:opacity-50"
            >
              Confirm Booking
            </button>
          </div>

        </div>
      </div>
    </>
  );
}
