import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardNavbar from "../components/DashboardNavbar";

export default function Settings() {
  const navigate = useNavigate();

  const [user] = useState({
    name: "Guest User",
    email: "guest@daysstay.com",
    phone: "+91 90000 00000",
  });

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userName");
    navigate("/");
  };

  return (
    <>
      {/* SIMPLE NAVBAR */}
      <DashboardNavbar title="Settings" variant="simple" />

      {/* PAGE CONTENT */}
      <div className="min-h-screen bg-[#f7f6f3] dark:bg-[#0f172a] px-4 sm:px-6 pt-24 pb-32">
        <div className="max-w-3xl mx-auto bg-white dark:bg-[#141c26] border dark:border-gray-700 shadow-md p-8">

          {/* PROFILE */}
          <section className="mb-10">
            <h2 className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">
              Profile
            </h2>

            <div className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Phone:</strong> {user.phone}</p>

              <button
                className="mt-3 px-4 py-2 border border-gray-900 dark:border-gray-300
                           hover:bg-gray-900 hover:text-white transition"
              >
                Edit Profile
              </button>
            </div>
          </section>

          {/* APPEARANCE */}
          <section className="mb-10">
            <h2 className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">
              Appearance
            </h2>

            <div className="flex items-center justify-between text-sm">
              <span>Dark Mode</span>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`w-12 h-6 flex items-center rounded-full p-1 transition
                  ${darkMode ? "bg-gray-900" : "bg-gray-300"}`}
              >
                <span
                  className={`w-4 h-4 bg-white rounded-full transform transition
                    ${darkMode ? "translate-x-6" : ""}`}
                />
              </button>
            </div>
          </section>

          {/* PREFERENCES */}
          <section className="mb-10">
            <h2 className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">
              Preferences
            </h2>

            <div className="flex items-center justify-between text-sm">
              <span>Notifications</span>
              <input
                type="checkbox"
                checked={notifications}
                onChange={() => setNotifications(!notifications)}
              />
            </div>
          </section>

          {/* ACCOUNT */}
          <section>
            <h2 className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">
              Account
            </h2>

            <button
              onClick={handleLogout}
              className="w-full py-3 border border-red-600 text-red-600
                         hover:bg-red-600 hover:text-white transition"
            >
              Log Out
            </button>
          </section>

        </div>
      </div>
    </>
  );
}
