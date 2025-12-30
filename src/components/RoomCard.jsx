// src/components/RoomCard.jsx
import { useNavigate } from "react-router-dom";

export default function RoomCard({ room }) {
  const navigate = useNavigate(); // ✅ THIS WAS MISSING

  return (
    <div className="bg-white border shadow-sm hover:shadow-lg transition flex flex-col">

      <img
        src={room.image}
        alt={room.name}
        className="h-44 w-full object-cover"
      />

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-semibold mb-1">
          {room.name}
        </h3>

        <p className="text-gray-600 mb-4">
          ₹{room.price} <span className="text-sm">/ night</span>
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {room.features.map((feature, index) => (
            <span
              key={index}
              className="text-xs px-3 py-1 border border-gray-200 bg-gray-50"
            >
              {feature}
            </span>
          ))}
        </div>

        <button
          onClick={() =>
            navigate("/booking", {
              state: { room },
            })
          }
          className="mt-auto w-full py-2 border border-gray-900
                     hover:bg-gray-900 hover:text-white transition"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}
