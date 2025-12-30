import { useNavigate } from "react-router-dom";

export default function AuthHeader() {
  const navigate = useNavigate();

  return (
    <div className="absolute top-6 left-1/2 -translate-x-1/2">
      <h1
        onClick={() => navigate("/")}
        className="
          text-2xl font-serif tracking-wide
          text-gray-900 cursor-pointer
          transition-all duration-300
          hover:tracking-widest hover:opacity-80
        "
      >
        Days Stay Hotel
      </h1>
    </div>
  );
}
