import { useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import { Home, ClipboardList, Apple, History, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isInitialized } = useAuth();

  useEffect(() => {
    if (isInitialized && !user) {
      navigate("/login", { replace: true });
    }
  }, [isInitialized, navigate, user]);

  const navItems = [
    { path: "/", icon: Home, label: "Beranda" },
    { path: "/screening", icon: ClipboardList, label: "Skrining" },
    { path: "/management", icon: Apple, label: "Manajemen" },
    { path: "/history", icon: History, label: "Riwayat" },
    { path: "/profile", icon: User, label: "Profil" },
  ];

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  if (!isInitialized || !user) {
    return null;
  }

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-cyan-50 to-white">
      <main className="flex-1 overflow-y-auto pb-24">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
        <div className="flex justify-around items-center h-16 max-w-lg mx-auto px-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
                  active
                    ? "text-[#0891b2]"
                    : "text-gray-500 hover:text-[#0891b2]"
                }`}
              >
                <Icon className={`w-6 h-6 mb-1 ${active ? "stroke-[2.5]" : ""}`} />
                <span className="text-[10px]">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
