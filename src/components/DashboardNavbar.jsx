import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function DashboardNavbar({
  title = "Days Stay Hotel",
  variant = "dashboard", // "dashboard" | "simple"
}) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userName");
    navigate("/");
  };

  return (
    <>
      {/* TOP BAR */}
      <header className="fixed top-0 w-full z-50 bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="h-16 flex items-center justify-between">

            {/* LEFT */}
            <div className="flex items-center gap-4">
              {variant === "simple" && (
                <button
                  onClick={() => navigate(-1)}
                  className="text-xl md:hidden"
                  aria-label="Go back"
                >
                  ←
                </button>
              )}

              {/* LOGO / TITLE */}
              <h1
                className="text-sm font-semibold tracking-wide cursor-pointer"
                onClick={() => navigate("/dashboard")}
              >
                {title}
              </h1>
            </div>

            {/* DESKTOP SERVICES */}
            {variant === "dashboard" && (
              <nav className="hidden md:flex items-center gap-6 text-sm">

                <button
                  onClick={() => alert("Calling reception (demo)")}
                  className="hover:underline"
                >
                  📞 Reception
                </button>

                <button
                  onClick={() => alert("Food ordering coming soon")}
                  className="hover:underline"
                >
                  🍽️ Order Food
                </button>

                <button
                  onClick={() => alert("Room service requested")}
                  className="hover:underline"
                >
                  🧹 Room Service
                </button>

                <button
                  onClick={() => navigate("/settings")}
                  className="hover:underline"
                >
                  ⚙️ Settings
                </button>

                <button
                  onClick={handleLogout}
                  className="text-red-600 hover:underline"
                >
                  Logout
                </button>
              </nav>
            )}

            {/* MOBILE HAMBURGER */}
            {variant === "dashboard" && (
              <button
                onClick={() => setOpen(true)}
                className="text-2xl md:hidden"
                aria-label="Open menu"
              >
                ☰
              </button>
            )}

            {variant === "simple" && <div className="w-6 md:hidden" />}
          </div>
        </div>
      </header>

      {/* MOBILE DRAWER */}
      {variant === "dashboard" && (
        <>
          {open && (
            <div
              className="fixed inset-0 z-40 bg-black/40 md:hidden"
              onClick={() => setOpen(false)}
            />
          )}

          <aside
            className={`
              fixed top-0 right-0 z-50 h-full w-64 bg-white shadow-lg
              transform transition-transform duration-300 md:hidden
              ${open ? "translate-x-0" : "translate-x-full"}
            `}
          >
            <div className="p-6 space-y-6">
              <h2 className="text-lg font-semibold">
                Guest Services
              </h2>

              <nav className="flex flex-col gap-4 text-sm">
                <button
                  onClick={() => {
                    alert("Calling reception (demo)");
                    setOpen(false);
                  }}
                  className="text-left"
                >
                  📞 Reception
                </button>

                <button
                  onClick={() => {
                    alert("Food ordering coming soon");
                    setOpen(false);
                  }}
                  className="text-left"
                >
                  🍽️ Order Food
                </button>

                <button
                  onClick={() => {
                    alert("Room service requested");
                    setOpen(false);
                  }}
                  className="text-left"
                >
                  🧹 Room Service
                </button>

                <button
                  onClick={() => {
                    navigate("/settings");
                    setOpen(false);
                  }}
                  className="text-left"
                >
                  ⚙️ Settings
                </button>

                <button
                  onClick={handleLogout}
                  className="text-left text-red-600"
                >
                  Logout
                </button>
              </nav>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
