import { Link } from "react-router";
import { Users, ClipboardList, TrendingUp, Activity } from "lucide-react";
import BottomNav from "../BottomNav";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";

export default function DoctorDashboard() {
  const doctorName = "Dr. Sarah Wijaya, Sp.PD";
  
  const stats = {
    totalPatients: 48,
    todayScreenings: 12,
    lowRisk: 20,
    mediumRisk: 18,
    highRisk: 10,
  };

  const recentPatients = [
    { id: 1, name: "Budi Santoso", age: 35, risk: "Sedang", date: "2026-03-01" },
    { id: 2, name: "Siti Nurhaliza", age: 42, risk: "Tinggi", date: "2026-03-01" },
    { id: 3, name: "Ahmad Hidayat", age: 28, risk: "Rendah", date: "2026-02-28" },
    { id: 4, name: "Dewi Lestari", age: 50, risk: "Tinggi", date: "2026-02-28" },
    { id: 5, name: "Rudi Hartono", age: 45, risk: "Sedang", date: "2026-02-27" },
  ];

  const getRiskBadge = (risk: string) => {
    if (risk === "Rendah") return "bg-emerald-100 text-emerald-700 border-emerald-300";
    if (risk === "Sedang") return "bg-yellow-100 text-yellow-700 border-yellow-300";
    return "bg-red-100 text-red-700 border-red-300";
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-emerald-600 text-white px-6 pt-8 pb-6 rounded-b-3xl shadow-lg">
        <h1 className="text-xl mb-1">Dashboard Dokter</h1>
        <p className="text-lg opacity-95">{doctorName}</p>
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
                  <p className="text-sm text-gray-600 mb-1">Skrining Hari Ini</p>
                  <p className="text-2xl text-emerald-600">{stats.todayScreenings}</p>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <ClipboardList className="text-emerald-600" size={24} />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Risk Distribution Chart */}
        <Card className="shadow-lg border-0 mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center">
              <TrendingUp className="mr-2 text-cyan-600" size={24} />
              Distribusi Risiko Pasien
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600">Risiko Rendah</span>
                  <span className="text-sm text-emerald-600">{stats.lowRisk} pasien</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-emerald-500 h-2 rounded-full"
                    style={{ width: `${(stats.lowRisk / stats.totalPatients) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600">Risiko Sedang</span>
                  <span className="text-sm text-yellow-600">{stats.mediumRisk} pasien</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-yellow-500 h-2 rounded-full"
                    style={{ width: `${(stats.mediumRisk / stats.totalPatients) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600">Risiko Tinggi</span>
                  <span className="text-sm text-red-600">{stats.highRisk} pasien</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-red-500 h-2 rounded-full"
                    style={{ width: `${(stats.highRisk / stats.totalPatients) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Patients */}
        <Card className="shadow-lg border-0 mb-4">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center">
                <Activity className="mr-2 text-cyan-600" size={24} />
                Pasien Terbaru
              </CardTitle>
              <Link to="/doctor/patients" className="text-sm text-cyan-600 hover:text-cyan-700">
                Lihat Semua →
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentPatients.map((patient) => (
                <Link key={patient.id} to={`/doctor/patients/${patient.id}`}>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex items-center flex-1">
                      <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center mr-3">
                        <Users className="text-cyan-600" size={20} />
                      </div>
                      <div>
                        <h3 className="text-sm text-gray-800">{patient.name}</h3>
                        <p className="text-xs text-gray-500">{patient.age} tahun</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <Badge className={`${getRiskBadge(patient.risk)} border text-xs mb-1`}>
                        {patient.risk}
                      </Badge>
                      <p className="text-xs text-gray-500">{patient.date}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <BottomNav userType="doctor" />
    </div>
  );
}
