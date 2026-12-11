import { Home, ClipboardList, Activity, History as HistoryIcon, User } from "lucide-react";
import { Link, useLocation } from "react-router";

interface BottomNavProps {
  userType: "patient" | "doctor" | "admin";
}

export default function BottomNav({ userType }: BottomNavProps) {
  const location = useLocation();

  const patientNav = [
    { name: "Beranda", icon: Home, path: "/patient/dashboard" },
    { name: "Skrining", icon: ClipboardList, path: "/patient/screening" },
    { name: "Manajemen", icon: Activity, path: "/patient/management" },
    { name: "Riwayat", icon: HistoryIcon, path: "/patient/history" },
    { name: "Profil", icon: User, path: "/patient/profile" },
  ];

  const doctorNav = [
    { name: "Dashboard", icon: Home, path: "/doctor/dashboard" },
    { name: "Pasien", icon: User, path: "/doctor/patients" },
    { name: "Hasil", icon: ClipboardList, path: "/doctor/screening-results" },
    { name: "Rekomendasi", icon: Activity, path: "/doctor/recommendations" },
    { name: "Profil", icon: User, path: "/doctor/profile" },
  ];

  const adminNav = [
    { name: "Dashboard", icon: Home, path: "/admin/dashboard" },
    { name: "Pasien", icon: User, path: "/admin/patient-management" },
    { name: "User", icon: User, path: "/admin/user-management" },
    { name: "Laporan", icon: ClipboardList, path: "/admin/reports" },
    { name: "Profil", icon: User, path: "/admin/profile" },
  ];

  const navItems = userType === "patient" ? patientNav : userType === "doctor" ? doctorNav : adminNav;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
      <div className="max-w-screen-sm mx-auto flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center flex-1 h-full ${
                isActive ? "text-cyan-600" : "text-gray-500"
              }`}
            >
              <Icon size={24} className={isActive ? "stroke-[2.5]" : ""} />
              <span className="text-xs mt-1">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
