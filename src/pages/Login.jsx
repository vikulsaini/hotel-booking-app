import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // redirect if already logged in
  useEffect(() => {
    if (localStorage.getItem("isLoggedIn") === "true") {
      navigate("/dashboard");
    }
  }, [navigate]);

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // DEMO delay (simulate API)
    setTimeout(() => {
      if (!email || !password) {
        setError("Please enter valid credentials");
        setLoading(false);
        return;
      }

      // ✅ DEMO LOGIN
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userName", "Vikul");

      navigate("/dashboard");
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#f7f6f3] flex items-center justify-center px-4 pt-24">
      <div className="w-full max-w-md bg-white border shadow-lg p-8">

        {/* TITLE */}
        <h1 className="text-3xl font-serif text-center mb-2">
          Welcome Back
        </h1>
        <p className="text-center text-sm text-gray-500 mb-8">
          Login to access your dashboard
        </p>

        {/* FORM */}
        <form onSubmit={handleLogin} className="space-y-5">

          {/* EMAIL */}
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border focus:outline-none focus:border-gray-900"
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-sm mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border pr-12 focus:outline-none focus:border-gray-900"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* ERROR */}
          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          {/* LOGIN BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 border border-gray-900 transition
              ${loading
                ? "bg-gray-300 cursor-not-allowed"
                : "hover:bg-gray-900 hover:text-white"
              }`}
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        {/* DEMO NOTE */}
        <p className="mt-6 text-xs text-center text-gray-400">
          Demo mode · Any email & password will work
        </p>
      </div>
    </div>
  );
}
