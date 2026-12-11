import { useState } from "react";
import { Link } from "react-router";
import { Search, Users, Filter } from "lucide-react";
import BottomNav from "../BottomNav";
import { Card, CardContent } from "../ui/card";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

interface Patient {
  id: number;
  name: string;
  age: number;
  gender: string;
  risk: string;
  lastScreening: string;
}

export default function PatientData() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRisk, setFilterRisk] = useState("all");

  const allPatients: Patient[] = [
    { id: 1, name: "Budi Santoso", age: 35, gender: "L", risk: "Sedang", lastScreening: "2026-03-01" },
    { id: 2, name: "Siti Nurhaliza", age: 42, gender: "P", risk: "Tinggi", lastScreening: "2026-03-01" },
    { id: 3, name: "Ahmad Hidayat", age: 28, gender: "L", risk: "Rendah", lastScreening: "2026-02-28" },
    { id: 4, name: "Dewi Lestari", age: 50, gender: "P", risk: "Tinggi", lastScreening: "2026-02-28" },
    { id: 5, name: "Rudi Hartono", age: 45, gender: "L", risk: "Sedang", lastScreening: "2026-02-27" },
    { id: 6, name: "Maya Putri", age: 33, gender: "P", risk: "Rendah", lastScreening: "2026-02-27" },
    { id: 7, name: "Andi Wijaya", age: 55, gender: "L", risk: "Tinggi", lastScreening: "2026-02-26" },
    { id: 8, name: "Linda Sari", age: 38, gender: "P", risk: "Sedang", lastScreening: "2026-02-26" },
    { id: 9, name: "Hendra Gunawan", age: 47, gender: "L", risk: "Sedang", lastScreening: "2026-02-25" },
    { id: 10, name: "Rina Kusuma", age: 31, gender: "P", risk: "Rendah", lastScreening: "2026-02-25" },
  ];

  const filteredPatients = allPatients.filter((patient) => {
    const matchesSearch = patient.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterRisk === "all" || patient.risk === filterRisk;
    return matchesSearch && matchesFilter;
  });

  const getRiskBadge = (risk: string) => {
    if (risk === "Rendah") return "bg-emerald-100 text-emerald-700 border-emerald-300";
    if (risk === "Sedang") return "bg-yellow-100 text-yellow-700 border-yellow-300";
    return "bg-red-100 text-red-700 border-red-300";
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-emerald-600 text-white px-6 py-6 shadow-lg">
        <h1 className="text-2xl mb-1">Data Pasien</h1>
        <p className="text-sm opacity-90">Daftar pasien GERD</p>
      </div>

      <div className="px-4 py-6">
        {/* Search */}
        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <Input
              type="text"
              placeholder="Cari nama pasien..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 border-gray-300 focus:border-cyan-500"
            />
          </div>
        </div>

        {/* Filter Tabs */}
        <Tabs value={filterRisk} onValueChange={setFilterRisk} className="mb-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all" className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white text-xs">
              Semua
            </TabsTrigger>
            <TabsTrigger value="Rendah" className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white text-xs">
              Rendah
            </TabsTrigger>
            <TabsTrigger value="Sedang" className="data-[state=active]:bg-yellow-600 data-[state=active]:text-white text-xs">
              Sedang
            </TabsTrigger>
            <TabsTrigger value="Tinggi" className="data-[state=active]:bg-red-600 data-[state=active]:text-white text-xs">
              Tinggi
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Patient List */}
        <div className="space-y-3">
          {filteredPatients.length === 0 ? (
            <Card className="shadow border-0">
              <CardContent className="p-8 text-center">
                <Users className="mx-auto text-gray-400 mb-3" size={48} />
                <p className="text-gray-600">Tidak ada pasien ditemukan</p>
              </CardContent>
            </Card>
          ) : (
            filteredPatients.map((patient) => (
              <Link key={patient.id} to={`/doctor/patients/${patient.id}`}>
                <Card className="shadow border-0 hover:shadow-lg transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center flex-1">
                        <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center mr-3">
                          <Users className="text-cyan-600" size={24} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-base text-gray-800 mb-1">{patient.name}</h3>
                          <div className="flex items-center space-x-3 text-xs text-gray-500">
                            <span>{patient.age} tahun</span>
                            <span>•</span>
                            <span>{patient.gender === "L" ? "Laki-laki" : "Perempuan"}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end">
                        <Badge className={`${getRiskBadge(patient.risk)} border text-xs mb-2`}>
                          {patient.risk}
                        </Badge>
                        <p className="text-xs text-gray-500">{patient.lastScreening}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))
          )}
        </div>

        {/* Results Count */}
        <p className="text-center text-gray-500 text-sm mt-4">
          Menampilkan {filteredPatients.length} dari {allPatients.length} pasien
        </p>
      </div>

      <BottomNav userType="doctor" />
    </div>
  );
}
