import { Link } from "react-router";
import { ClipboardList, Utensils, Bell, History as HistoryIcon, AlertCircle, BookOpen } from "lucide-react";
import BottomNav from "../BottomNav";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";

export default function PatientDashboard() {
  const userName = "Budi Santoso";
  const lastRiskLevel = "Sedang";
  const lastScreeningDate = "25 Februari 2026";

  const quickMenus = [
    {
      name: "Skrining GERD-Q",
      icon: ClipboardList,
      path: "/patient/screening",
      bgColor: "bg-cyan-50",
      iconColor: "text-cyan-600",
    },
    {
      name: "Pola Makan",
      icon: Utensils,
      path: "/patient/management?tab=diet",
      bgColor: "bg-emerald-50",
      iconColor: "text-emerald-600",
    },
    {
      name: "Pengingat Obat",
      icon: Bell,
      path: "/patient/management?tab=medication",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      name: "Riwayat Gejala",
      icon: HistoryIcon,
      path: "/patient/history",
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600",
    },
  ];

  const getRiskBadgeColor = (level: string) => {
    if (level === "Rendah") return "bg-emerald-100 text-emerald-700 border-emerald-300";
    if (level === "Sedang") return "bg-yellow-100 text-yellow-700 border-yellow-300";
    return "bg-red-100 text-red-700 border-red-300";
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-emerald-600 text-white px-6 pt-8 pb-6 rounded-b-3xl shadow-lg">
        <h1 className="text-2xl mb-1">Selamat Datang,</h1>
        <p className="text-xl opacity-95">{userName}</p>
      </div>

      <div className="px-4 -mt-4">
        {/* Status Card */}
        <Card className="shadow-lg border-0 mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center">
              <AlertCircle className="mr-2 text-cyan-600" size={24} />
              Status Terakhir
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Hasil Skrining Terakhir</p>
                <p className="text-xs text-gray-500">{lastScreeningDate}</p>
              </div>
              <div className="flex flex-col items-end">
                <p className="text-sm text-gray-600 mb-2">Risiko GERD:</p>
                <Badge className={`${getRiskBadgeColor(lastRiskLevel)} border px-4 py-1`}>
                  {lastRiskLevel}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Menu */}
        <div className="mb-6">
          <h2 className="text-lg text-gray-800 mb-4 px-2">Menu Cepat</h2>
          <div className="grid grid-cols-2 gap-3">
            {quickMenus.map((menu) => {
              const Icon = menu.icon;
              return (
                <Link key={menu.path} to={menu.path}>
                  <Card className="shadow hover:shadow-lg transition-shadow border-0 h-full">
                    <CardContent className="flex flex-col items-center justify-center p-6">
                      <div className={`${menu.bgColor} w-16 h-16 rounded-full flex items-center justify-center mb-3`}>
                        <Icon className={menu.iconColor} size={28} />
                      </div>
                      <p className="text-sm text-center text-gray-700">{menu.name}</p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Education Banner */}
        <Link to="/patient/management?tab=education">
          <Card className="shadow-lg border-0 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white hover:from-cyan-600 hover:to-emerald-600 transition-all">
            <CardContent className="flex items-center p-5">
              <div className="bg-white/20 w-14 h-14 rounded-full flex items-center justify-center mr-4">
                <BookOpen size={28} />
              </div>
              <div>
                <h3 className="text-lg mb-1">Edukasi GERD</h3>
                <p className="text-sm opacity-90">Kenali GERD dan Cara Mencegahnya</p>
              </div>
            </CardContent>
          </Card>
        </Link>

        {/* Tips Card */}
        <Card className="shadow border-cyan-100 border-2 mt-4 mb-4">
          <CardContent className="p-4">
            <div className="flex items-start">
              <div className="bg-cyan-50 p-2 rounded-lg mr-3">
                <AlertCircle className="text-cyan-600" size={20} />
              </div>
              <div>
                <h4 className="text-sm text-gray-800 mb-1">Tips Hari Ini</h4>
                <p className="text-xs text-gray-600">
                  Hindari makanan pedas dan asam untuk mengurangi gejala GERD. Makan dalam porsi kecil tapi sering.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <BottomNav userType="patient" />
    </div>
  );
}
