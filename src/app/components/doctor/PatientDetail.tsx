import { useParams, useNavigate } from "react-router";
import { ArrowLeft, User, Calendar, Activity, TrendingUp, FileText } from "lucide-react";
import BottomNav from "../BottomNav";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

export default function PatientDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock patient data
  const patient = {
    id: parseInt(id || "1"),
    name: "Budi Santoso",
    age: 35,
    gender: "Laki-laki",
    email: "budi.santoso@email.com",
    phone: "081234567890",
    risk: "Sedang",
    lastScore: 8,
    medicalHistory: "Gastritis, Hipertensi",
  };

  const screeningHistory = [
    { date: "2026-02-25", score: 8, risk: "Sedang" },
    { date: "2026-02-15", score: 6, risk: "Rendah" },
    { date: "2026-02-01", score: 10, risk: "Sedang" },
    { date: "2026-01-15", score: 12, risk: "Sedang" },
  ];

  const symptoms = [
    { date: "2026-03-01", symptom: "Nyeri ulu hati", severity: "Sedang" },
    { date: "2026-02-28", symptom: "Regurgitasi", severity: "Ringan" },
    { date: "2026-02-25", symptom: "Nyeri dada", severity: "Sedang" },
  ];

  const getRiskBadge = (risk: string) => {
    if (risk === "Rendah") return "bg-emerald-100 text-emerald-700 border-emerald-300";
    if (risk === "Sedang") return "bg-yellow-100 text-yellow-700 border-yellow-300";
    return "bg-red-100 text-red-700 border-red-300";
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-emerald-600 text-white px-6 py-4 shadow-lg">
        <div className="flex items-center mb-4">
          <button onClick={() => navigate(-1)} className="mr-4">
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-xl">Detail Pasien</h1>
            <p className="text-sm opacity-90">Informasi lengkap pasien</p>
          </div>
        </div>

        {/* Patient Header Info */}
        <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mr-4">
                <User className="text-cyan-600" size={32} />
              </div>
              <div className="flex-1">
                <h2 className="text-xl text-white mb-1">{patient.name}</h2>
                <p className="text-sm text-white/90">{patient.age} tahun • {patient.gender}</p>
              </div>
              <Badge className={`${getRiskBadge(patient.risk)} border`}>
                {patient.risk}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="px-4 py-6">
        <Tabs defaultValue="biodata" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="biodata" className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white text-xs">
              Biodata
            </TabsTrigger>
            <TabsTrigger value="screening" className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white text-xs">
              Skrining
            </TabsTrigger>
            <TabsTrigger value="symptoms" className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white text-xs">
              Gejala
            </TabsTrigger>
          </TabsList>

          {/* Biodata Tab */}
          <TabsContent value="biodata">
            <Card className="shadow-lg border-0 mb-4">
              <CardHeader>
                <CardTitle className="text-lg">Informasi Personal</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-cyan-50 rounded-lg flex items-center justify-center mr-3">
                    <User className="text-cyan-600" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Nama Lengkap</p>
                    <p className="text-base text-gray-800">{patient.name}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center mr-3">
                    <Calendar className="text-emerald-600" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Umur</p>
                    <p className="text-base text-gray-800">{patient.age} tahun</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mr-3">
                    <User className="text-blue-600" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Jenis Kelamin</p>
                    <p className="text-base text-gray-800">{patient.gender}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center mr-3">
                    <FileText className="text-purple-600" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="text-base text-gray-800">{patient.email}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center mr-3">
                    <FileText className="text-orange-600" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">No. HP</p>
                    <p className="text-base text-gray-800">{patient.phone}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-lg">Riwayat Medis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center mr-3">
                    <Activity className="text-red-600" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Riwayat Penyakit</p>
                    <p className="text-base text-gray-800">{patient.medicalHistory}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Screening Tab */}
          <TabsContent value="screening">
            <Card className="shadow-lg border-0 mb-4">
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <TrendingUp className="mr-2 text-cyan-600" size={24} />
                  Grafik Perkembangan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {screeningHistory.map((item, index) => (
                    <div key={index} className="flex items-center">
                      <span className="text-xs text-gray-500 w-24">{item.date}</span>
                      <div className="flex-1 ml-4">
                        <div className="w-full bg-gray-200 rounded-full h-6 relative">
                          <div
                            className={`h-6 rounded-full ${
                              item.risk === "Rendah"
                                ? "bg-emerald-500"
                                : item.risk === "Sedang"
                                ? "bg-yellow-500"
                                : "bg-red-500"
                            }`}
                            style={{ width: `${(item.score / 18) * 100}%` }}
                          >
                            <span className="absolute right-2 text-xs text-white top-1">{item.score}</span>
                          </div>
                        </div>
                      </div>
                      <Badge className={`${getRiskBadge(item.risk)} border text-xs ml-3 w-20 justify-center`}>
                        {item.risk}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-lg">Hasil Terakhir</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-4">
                  <div className="text-4xl text-cyan-600 mb-2">{patient.lastScore}/18</div>
                  <Badge className={`${getRiskBadge(patient.risk)} border px-6 py-2 text-base`}>
                    Risiko {patient.risk}
                  </Badge>
                  <p className="text-sm text-gray-500 mt-3">Tanggal: 25 Februari 2026</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Symptoms Tab */}
          <TabsContent value="symptoms">
            <div className="space-y-3">
              {symptoms.map((item, index) => (
                <Card key={index} className="shadow-lg border-0">
                  <CardContent className="p-4">
                    <div className="flex items-start">
                      <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center mr-3">
                        <Activity className="text-orange-600" size={20} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-600 mb-1">{item.date}</p>
                        <h3 className="text-base text-gray-800 mb-2">{item.symptom}</h3>
                        <Badge className={`${
                          item.severity === "Ringan"
                            ? "bg-emerald-100 text-emerald-700 border-emerald-300"
                            : "bg-yellow-100 text-yellow-700 border-yellow-300"
                        } border text-xs`}>
                          {item.severity}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNav userType="doctor" />
    </div>
  );
}
