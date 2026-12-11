import { useState } from "react";
import { Link } from "react-router";
import { ClipboardList, Filter } from "lucide-react";
import BottomNav from "../BottomNav";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

interface ScreeningResult {
  id: number;
  patientName: string;
  patientId: number;
  date: string;
  score: number;
  risk: string;
}

export default function ScreeningResults() {
  const [filterRisk, setFilterRisk] = useState("all");

  const results: ScreeningResult[] = [
    { id: 1, patientName: "Budi Santoso", patientId: 1, date: "2026-03-01", score: 8, risk: "Sedang" },
    { id: 2, patientName: "Siti Nurhaliza", patientId: 2, date: "2026-03-01", score: 14, risk: "Tinggi" },
    { id: 3, patientName: "Ahmad Hidayat", patientId: 3, date: "2026-02-28", score: 5, risk: "Rendah" },
    { id: 4, patientName: "Dewi Lestari", patientId: 4, date: "2026-02-28", score: 16, risk: "Tinggi" },
    { id: 5, patientName: "Rudi Hartono", patientId: 5, date: "2026-02-27", score: 9, risk: "Sedang" },
    { id: 6, patientName: "Maya Putri", patientId: 6, date: "2026-02-27", score: 4, risk: "Rendah" },
    { id: 7, patientName: "Andi Wijaya", patientId: 7, date: "2026-02-26", score: 15, risk: "Tinggi" },
    { id: 8, patientName: "Linda Sari", patientId: 8, date: "2026-02-26", score: 10, risk: "Sedang" },
  ];

  const filteredResults = filterRisk === "all" 
    ? results 
    : results.filter((r) => r.risk === filterRisk);

  const getRiskBadge = (risk: string) => {
    if (risk === "Rendah") return "bg-emerald-100 text-emerald-700 border-emerald-300";
    if (risk === "Sedang") return "bg-yellow-100 text-yellow-700 border-yellow-300";
    return "bg-red-100 text-red-700 border-red-300";
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-emerald-600 text-white px-6 py-6 shadow-lg">
        <h1 className="text-2xl mb-1">Hasil Skrining</h1>
        <p className="text-sm opacity-90">Daftar hasil skrining pasien</p>
      </div>

      <div className="px-4 py-6">
        {/* Filter */}
        <Card className="shadow-lg border-0 mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              <Filter className="mr-2 text-cyan-600" size={20} />
              Filter Risiko
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={filterRisk} onValueChange={setFilterRisk}>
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
          </CardContent>
        </Card>

        {/* Results Table */}
        <div className="space-y-3">
          {filteredResults.map((result) => (
            <Link key={result.id} to={`/doctor/patients/${result.patientId}`}>
              <Card className="shadow border-0 hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center flex-1">
                      <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center mr-3">
                        <ClipboardList className="text-cyan-600" size={24} />
                      </div>
                      <div>
                        <h3 className="text-base text-gray-800">{result.patientName}</h3>
                        <p className="text-xs text-gray-500">{result.date}</p>
                      </div>
                    </div>
                    <Badge className={`${getRiskBadge(result.risk)} border`}>
                      {result.risk}
                    </Badge>
                  </div>
                  <div className="flex items-center">
                    <span className="text-sm text-gray-600 mr-3">Skor GERD-Q:</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2 mr-3">
                      <div
                        className={`h-2 rounded-full ${
                          result.risk === "Rendah"
                            ? "bg-emerald-500"
                            : result.risk === "Sedang"
                            ? "bg-yellow-500"
                            : "bg-red-500"
                        }`}
                        style={{ width: `${(result.score / 18) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-800 w-12 text-right">{result.score}/18</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Results Count */}
        <p className="text-center text-gray-500 text-sm mt-6">
          Menampilkan {filteredResults.length} dari {results.length} hasil
        </p>
      </div>

      <BottomNav userType="doctor" />
    </div>
  );
}
