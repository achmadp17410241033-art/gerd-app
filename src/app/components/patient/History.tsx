import { useState } from "react";
import { Calendar, TrendingDown, TrendingUp } from "lucide-react";
import BottomNav from "../BottomNav";
import { Card, CardContent } from "../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Badge } from "../ui/badge";

interface HistoryItem {
  id: number;
  date: string;
  type: "screening" | "symptom" | "diet";
  data: any;
}

export default function History() {
  const [activeTab, setActiveTab] = useState("screening");

  const screeningHistory: HistoryItem[] = [
    { id: 1, date: "2026-02-25", type: "screening", data: { score: 8, risk: "Sedang" } },
    { id: 2, date: "2026-02-15", type: "screening", data: { score: 6, risk: "Rendah" } },
    { id: 3, date: "2026-02-01", type: "screening", data: { score: 10, risk: "Sedang" } },
    { id: 4, date: "2026-01-15", type: "screening", data: { score: 12, risk: "Sedang" } },
    { id: 5, date: "2026-01-01", type: "screening", data: { score: 5, risk: "Rendah" } },
  ];

  const symptomHistory: HistoryItem[] = [
    { id: 1, date: "2026-03-01", type: "symptom", data: { symptom: "Nyeri ulu hati", severity: "Sedang", duration: "2 jam" } },
    { id: 2, date: "2026-02-28", type: "symptom", data: { symptom: "Regurgitasi", severity: "Ringan", duration: "30 menit" } },
    { id: 3, date: "2026-02-27", type: "symptom", data: { symptom: "Mual", severity: "Ringan", duration: "1 jam" } },
    { id: 4, date: "2026-02-25", type: "symptom", data: { symptom: "Nyeri dada", severity: "Sedang", duration: "3 jam" } },
    { id: 5, date: "2026-02-24", type: "symptom", data: { symptom: "Kesulitan menelan", severity: "Ringan", duration: "15 menit" } },
  ];

  const dietHistory: HistoryItem[] = [
    { id: 1, date: "2026-03-01", type: "diet", data: { meal: "Sarapan", foods: ["Oatmeal", "Pisang", "Teh herbal"], safe: true } },
    { id: 2, date: "2026-03-01", type: "diet", data: { meal: "Makan Siang", foods: ["Ayam rebus", "Nasi putih", "Brokoli"], safe: true } },
    { id: 3, date: "2026-02-28", type: "diet", data: { meal: "Makan Malam", foods: ["Ikan bakar", "Kentang", "Wortel"], safe: true } },
    { id: 4, date: "2026-02-28", type: "diet", data: { meal: "Snack", foods: ["Kopi", "Cokelat"], safe: false } },
    { id: 5, date: "2026-02-27", type: "diet", data: { meal: "Sarapan", foods: ["Roti tawar", "Selai", "Susu"], safe: true } },
  ];

  const getRiskBadge = (risk: string) => {
    if (risk === "Rendah") return "bg-emerald-100 text-emerald-700 border-emerald-300";
    if (risk === "Sedang") return "bg-yellow-100 text-yellow-700 border-yellow-300";
    return "bg-red-100 text-red-700 border-red-300";
  };

  const getSeverityBadge = (severity: string) => {
    if (severity === "Ringan") return "bg-emerald-100 text-emerald-700 border-emerald-300";
    if (severity === "Sedang") return "bg-yellow-100 text-yellow-700 border-yellow-300";
    return "bg-red-100 text-red-700 border-red-300";
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-emerald-600 text-white px-6 py-6 shadow-lg">
        <h1 className="text-2xl mb-1">Riwayat</h1>
        <p className="text-sm opacity-90">Lihat riwayat kesehatan Anda</p>
      </div>

      <div className="px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="screening" className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white text-xs">
              Skrining
            </TabsTrigger>
            <TabsTrigger value="symptom" className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white text-xs">
              Gejala
            </TabsTrigger>
            <TabsTrigger value="diet" className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white text-xs">
              Pola Makan
            </TabsTrigger>
          </TabsList>

          {/* Screening History */}
          <TabsContent value="screening" className="space-y-3">
            {screeningHistory.map((item, index) => {
              const prevItem = screeningHistory[index + 1];
              const trend = prevItem ? (item.data.score > prevItem.data.score ? "up" : item.data.score < prevItem.data.score ? "down" : "same") : null;
              
              return (
                <Card key={item.id} className="shadow border-0">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start flex-1">
                        <div className="bg-cyan-50 w-12 h-12 rounded-lg flex items-center justify-center mr-3">
                          <Calendar className="text-cyan-600" size={24} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-600 mb-1">{formatDate(item.date)}</p>
                          <div className="flex items-center mb-2">
                            <span className="text-base text-gray-800 mr-2">Skor: {item.data.score}/18</span>
                            {trend && (
                              <span className={trend === "up" ? "text-red-600" : trend === "down" ? "text-emerald-600" : "text-gray-400"}>
                                {trend === "up" ? <TrendingUp size={16} /> : trend === "down" ? <TrendingDown size={16} /> : null}
                              </span>
                            )}
                          </div>
                          <Badge className={`${getRiskBadge(item.data.risk)} border text-xs`}>
                            Risiko {item.data.risk}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </TabsContent>

          {/* Symptom History */}
          <TabsContent value="symptom" className="space-y-3">
            {symptomHistory.map((item) => (
              <Card key={item.id} className="shadow border-0">
                <CardContent className="p-4">
                  <div className="flex items-start">
                    <div className="bg-orange-50 w-12 h-12 rounded-lg flex items-center justify-center mr-3">
                      <Calendar className="text-orange-600" size={24} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-600 mb-1">{formatDate(item.date)}</p>
                      <h3 className="text-base text-gray-800 mb-2">{item.data.symptom}</h3>
                      <div className="flex items-center space-x-2">
                        <Badge className={`${getSeverityBadge(item.data.severity)} border text-xs`}>
                          {item.data.severity}
                        </Badge>
                        <span className="text-xs text-gray-500">Durasi: {item.data.duration}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Diet History */}
          <TabsContent value="diet" className="space-y-3">
            {dietHistory.map((item) => (
              <Card key={item.id} className="shadow border-0">
                <CardContent className="p-4">
                  <div className="flex items-start">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-3 ${
                      item.data.safe ? "bg-emerald-50" : "bg-red-50"
                    }`}>
                      <Calendar className={item.data.safe ? "text-emerald-600" : "text-red-600"} size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-sm text-gray-600">{formatDate(item.date)}</p>
                        <Badge className={`text-xs ${
                          item.data.safe 
                            ? "bg-emerald-100 text-emerald-700 border-emerald-300" 
                            : "bg-red-100 text-red-700 border-red-300"
                        } border`}>
                          {item.data.safe ? "✓ Aman" : "✗ Pantangan"}
                        </Badge>
                      </div>
                      <h3 className="text-base text-gray-800 mb-2">{item.data.meal}</h3>
                      <div className="flex flex-wrap gap-1">
                        {item.data.foods.map((food: string, idx: number) => (
                          <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                            {food}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>

      <BottomNav userType="patient" />
    </div>
  );
}
