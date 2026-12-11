import { Users, ClipboardList, UserCheck, TrendingUp } from "lucide-react";
import BottomNav from "../BottomNav";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export default function AdminDashboard() {
  const stats = {
    totalPatients: 248,
    totalDoctors: 15,
    totalScreenings: 1240,
    todayActivity: 45,
  };

  const recentActivity = [
    { type: "patient", action: "Pasien baru terdaftar", name: "Budi Santoso", time: "5 menit lalu" },
    { type: "screening", action: "Skrining dilakukan", name: "Siti Nurhaliza", time: "12 menit lalu" },
    { type: "doctor", action: "Dokter login", name: "Dr. Sarah Wijaya", time: "25 menit lalu" },
    { type: "patient", action: "Data pasien diperbarui", name: "Ahmad Hidayat", time: "1 jam lalu" },
    { type: "screening", action: "Skrining dilakukan", name: "Dewi Lestari", time: "2 jam lalu" },
  ];

  const monthlyData = [
    { month: "Jan", patients: 35, screenings: 156 },
    { month: "Feb", patients: 42, screenings: 198 },
    { month: "Mar", patients: 38, screenings: 175 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-emerald-600 text-white px-6 pt-8 pb-6 rounded-b-3xl shadow-lg">
        <h1 className="text-2xl mb-1">Dashboard Admin</h1>
        <p className="text-sm opacity-90">Sistem Manajemen GerdMobile</p>
      </div>

      <div className="px-4 -mt-4">
        {/* Statistics Cards */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <Card className="shadow-lg border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Pasien</p>
                  <p className="text-2xl text-cyan-600">{stats.totalPatients}</p>
                </div>
                <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center">
                  <Users className="text-cyan-600" size={24} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Dokter</p>
                  <p className="text-2xl text-emerald-600">{stats.totalDoctors}</p>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <UserCheck className="text-emerald-600" size={24} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Skrining</p>
                  <p className="text-2xl text-purple-600">{stats.totalScreenings}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <ClipboardList className="text-purple-600" size={24} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Aktivitas Hari Ini</p>
                  <p className="text-2xl text-orange-600">{stats.todayActivity}</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="text-orange-600" size={24} />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Monthly Statistics */}
        <Card className="shadow-lg border-0 mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center">
              <TrendingUp className="mr-2 text-cyan-600" size={24} />
              Statistik Bulanan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {monthlyData.map((data, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">{data.month} 2026</span>
                    <div className="flex items-center space-x-4 text-xs">
                      <span className="text-cyan-600">{data.patients} pasien</span>
                      <span className="text-emerald-600">{data.screenings} skrining</span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-cyan-500 h-2 rounded-full"
                        style={{ width: `${(data.patients / 50) * 100}%` }}
                      ></div>
                    </div>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-emerald-500 h-2 rounded-full"
                        style={{ width: `${(data.screenings / 200) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="shadow-lg border-0 mb-4">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Aktivitas Terbaru</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start p-3 bg-gray-50 rounded-lg">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${
                      activity.type === "patient"
                        ? "bg-cyan-100"
                        : activity.type === "doctor"
                        ? "bg-emerald-100"
                        : "bg-purple-100"
                    }`}
                  >
                    {activity.type === "patient" ? (
                      <Users className="text-cyan-600" size={20} />
                    ) : activity.type === "doctor" ? (
                      <UserCheck className="text-emerald-600" size={20} />
                    ) : (
                      <ClipboardList className="text-purple-600" size={20} />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-800">{activity.action}</p>
                    <p className="text-xs text-gray-600 mb-1">{activity.name}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <BottomNav userType="admin" />
    </div>
  );
}
