// src/pages/Rooms.jsx
import RoomCard from "../components/RoomCard";
import { roomsData } from "../data/roomsData";

export default function Rooms() {
  return (
 <div className="min-h-screen bg-[#f7f6f3] px-4 sm:px-6 pt-32 sm:pt-28 pb-16">

      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-serif text-center mb-4">
          Our Rooms
        </h1>

        <p className="text-center text-gray-500 mb-12">
          Comfortable & affordable stays for every traveler
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {roomsData.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </div>
    </div>
  );
}
