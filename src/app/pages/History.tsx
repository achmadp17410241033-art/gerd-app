import { useState } from "react";
import { useNavigate } from "react-router";
import { ChevronLeft, Calendar, TrendingUp, Download } from "lucide-react";
import * as Tabs from "@radix-ui/react-tabs";
import * as Dialog from "@radix-ui/react-dialog";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useAuth } from "../context/AuthContext";
import { getLocalDateKey } from "../utils/date";
import { Button } from "../components/ui/button";
import type { MedicineReportEntry } from "../utils/exportPatientReport";

export function History() {
  const navigate = useNavigate();
  const { symptoms, addSymptom, screeningResults, meals, user } = useAuth();
  const [activeTab, setActiveTab] = useState("screening");
  const [showAddSymptom, setShowAddSymptom] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState("");
  const [newSymptom, setNewSymptom] = useState({
    symptoms: [] as string[],
    severity: 5,
    notes: "",
  });

  if (!user) {
    return null;
  }

  // Filter data by current user
  const userScreeningResults = screeningResults.filter(s => s.userId === user.id);
  const userSymptoms = symptoms.filter(s => s.userId === user.id);
  const userMeals = meals.filter(m => m.userId === user.id);

  // Group meals by date
  const mealsByDate = userMeals.reduce((acc, meal) => {
    if (!acc[meal.date]) {
      acc[meal.date] = { breakfast: [], lunch: [], dinner: [], snack: [] };
    }
    acc[meal.date][meal.category].push(meal.foodName);
    return acc;
  }, {} as Record<string, { breakfast: string[]; lunch: string[]; dinner: string[]; snack: string[] }>);

  const foodHistory = Object.entries(mealsByDate).map(([date, meals]) => ({
    id: date,
    date: new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
    breakfast: meals.breakfast.join(", ") || "-",
    lunch: meals.lunch.join(", ") || "-",
    dinner: meals.dinner.join(", ") || "-",
  })).reverse();

  const chartData = userScreeningResults
    .slice()
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map((item, index) => ({
      name: `${new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}-${index}`,
      date: new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
      score: item.score,
    }));

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Rendah":
        return "#10b981";
      case "Sedang":
        return "#f59e0b";
      case "Tinggi":
        return "#ef4444";
      default:
        return "#6b7280";
    }
  };

  const getRiskBgColor = (risk: string) => {
    switch (risk) {
      case "Rendah":
        return "#d1fae5";
      case "Sedang":
        return "#fef3c7";
      case "Tinggi":
        return "#fee2e2";
      default:
        return "#f3f4f6";
    }
  };

  const handleExportPdf = async () => {
    setIsExporting(true);
    setExportError("");

    try {
      const storedMedicines = localStorage.getItem(`medicines:${user.id}`);
      const medicines: MedicineReportEntry[] = storedMedicines
        ? JSON.parse(storedMedicines)
        : [];
      const { exportPatientReportPdf } = await import("../utils/exportPatientReport");

      exportPatientReportPdf({
        user,
        screenings: userScreeningResults,
        symptoms: userSymptoms,
        meals: userMeals,
        medicines,
      });
    } catch {
      setExportError("PDF gagal dibuat. Silakan coba kembali.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 to-white pb-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0891b2] to-[#10b981] pt-12 pb-8 px-6 rounded-b-[2rem] shadow-lg">
        <div className="max-w-lg mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="text-white mb-4 flex items-center gap-2 hover:gap-3 transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Kembali</span>
          </button>
          <h1 className="text-white mb-2">Riwayat Kesehatan</h1>
          <p className="text-white/90 text-sm">
            Lihat riwayat skrining, gejala, dan pola makan
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-lg mx-auto px-6 mt-6">
        <div className="bg-card rounded-2xl shadow-md p-4 mb-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-card-foreground font-medium">Laporan kesehatan pasien</p>
              <p className="text-muted-foreground text-xs mt-1">
                CPPT, skrining, obat, dan pola makan
              </p>
            </div>
            <Button onClick={handleExportPdf} disabled={isExporting}>
              <Download />
              {isExporting ? "Membuat..." : "Ekspor PDF"}
            </Button>
          </div>
          {exportError && (
            <p className="text-destructive text-xs mt-3" role="alert">
              {exportError}
            </p>
          )}
        </div>

        <Tabs.Root value={activeTab} onValueChange={setActiveTab}>
          {/* Tab List */}
          <Tabs.List className="flex gap-2 mb-6 bg-white rounded-2xl p-2 shadow-md">
            <Tabs.Trigger
              value="screening"
              className={`flex-1 py-3 px-3 rounded-xl transition-all ${
                activeTab === "screening"
                  ? "bg-gradient-to-r from-[#0891b2] to-[#10b981] text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <span className="text-sm">Skrining</span>
            </Tabs.Trigger>

            <Tabs.Trigger
              value="symptoms"
              className={`flex-1 py-3 px-3 rounded-xl transition-all ${
                activeTab === "symptoms"
                  ? "bg-gradient-to-r from-[#0891b2] to-[#10b981] text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <span className="text-sm">Gejala</span>
            </Tabs.Trigger>

            <Tabs.Trigger
              value="food"
              className={`flex-1 py-3 px-3 rounded-xl transition-all ${
                activeTab === "food"
                  ? "bg-gradient-to-r from-[#0891b2] to-[#10b981] text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <span className="text-sm">Pola Makan</span>
            </Tabs.Trigger>
          </Tabs.List>

          {/* Screening History Tab */}
          <Tabs.Content value="screening" className="space-y-5">
            {/* Chart */}
            {chartData.length > 0 && (
              <div className="bg-white rounded-2xl shadow-lg p-5">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-[#0891b2]" />
                  <h3 className="text-gray-800">Grafik Perkembangan</h3>
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 10, fill: "#6b7280" }}
                    />
                    <YAxis tick={{ fontSize: 10, fill: "#6b7280" }} domain={[0, 24]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "1px solid #e5e7eb",
                        borderRadius: "8px",
                        fontSize: "12px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="score"
                      stroke="#0891b2"
                      strokeWidth={3}
                      dot={{ fill: "#0891b2", r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* History List */}
            <div className="space-y-3">
              {userScreeningResults.length > 0 ? (
                userScreeningResults.map((item) => (
                  <div
                    key={`screening-${item.id}`}
                    className="bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                      </div>
                      <span
                        className="px-3 py-1 rounded-full text-xs"
                        style={{
                          backgroundColor: getRiskBgColor(item.risk),
                          color: getRiskColor(item.risk),
                        }}
                      >
                        {item.risk}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-800 text-sm">Skor GERD-Q</span>
                      <span
                        className="text-xl"
                        style={{ color: getRiskColor(item.risk) }}
                      >
                        {item.score}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-white rounded-2xl shadow-md p-6 text-center text-gray-500">
                  Belum ada riwayat skrining
                </div>
              )}
            </div>
          </Tabs.Content>

          {/* Symptoms History Tab */}
          <Tabs.Content value="symptoms" className="space-y-3">
            {userSymptoms.length > 0 ? (
              userSymptoms.map((item) => (
                <div
                  key={`symptom-${item.id}`}
                  className="bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Calendar className="w-4 h-4 text-[#0891b2]" />
                    <span className="text-sm text-gray-600">{new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                  </div>
                  <p className="text-sm text-gray-800 leading-relaxed">
                    {item.notes}
                  </p>
                </div>
              ))
            ) : (
              <div className="bg-white rounded-2xl shadow-md p-6 text-center text-gray-500">
                Belum ada catatan gejala
              </div>
            )}

            {/* Add Symptom Button */}
            <button
              className="w-full bg-gradient-to-r from-[#0891b2] to-[#10b981] text-white py-4 rounded-xl hover:shadow-lg transition-all duration-200 hover:scale-[1.02] flex items-center justify-center gap-2"
              onClick={() => setShowAddSymptom(true)}
            >
              <Calendar className="w-5 h-5" />
              Catat Gejala Hari Ini
            </button>

            {/* Add Symptom Dialog */}
            <Dialog.Root open={showAddSymptom} onOpenChange={setShowAddSymptom}>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 bg-black/50 z-50" />
                <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-2xl shadow-lg w-full max-w-lg z-50 max-h-[90vh] overflow-y-auto mx-4">
                  <Dialog.Title className="text-xl font-bold mb-4">
                    Catat Gejala Baru
                  </Dialog.Title>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Gejala
                      </label>
                      <input
                        type="text"
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        value={newSymptom.notes}
                        onChange={(e) =>
                          setNewSymptom({ ...newSymptom, notes: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Tingkat Kesulitan
                      </label>
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={newSymptom.severity}
                        onChange={(e) =>
                          setNewSymptom({
                            ...newSymptom,
                            severity: parseInt(e.target.value),
                          })
                        }
                        className="mt-1 block w-full"
                      />
                      <span className="text-sm text-gray-500">
                        {newSymptom.severity}
                      </span>
                    </div>
                  </div>
                  <div className="mt-6 flex justify-end">
                    <Dialog.Close
                      className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md mr-2"
                    >
                      Batal
                    </Dialog.Close>
                    <button
                      disabled={!newSymptom.notes.trim()}
                      className="bg-gradient-to-r from-[#0891b2] to-[#10b981] text-white px-4 py-2 rounded-md"
                      onClick={() => {
                        const symptomNotes = newSymptom.notes.trim();
                        if (!symptomNotes) return;
                        addSymptom({
                          date: getLocalDateKey(),
                          symptoms: [symptomNotes],
                          severity: newSymptom.severity,
                          notes: symptomNotes,
                        });
                        setShowAddSymptom(false);
                        setNewSymptom({ symptoms: [], severity: 5, notes: "" });
                      }}
                    >
                      Simpan
                    </button>
                  </div>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </Tabs.Content>

          {/* Food History Tab */}
          <Tabs.Content value="food" className="space-y-3">
            {foodHistory.length > 0 ? (
              foodHistory.map((item) => (
                <div
                  key={`food-${item.id}`}
                  className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Calendar className="w-4 h-4 text-[#0891b2]" />
                    <span className="text-sm text-gray-600">{item.date}</span>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">🌅</span>
                        <h4 className="text-gray-800 text-sm">Sarapan</h4>
                      </div>
                      <p className="text-sm text-gray-600 pl-7">{item.breakfast}</p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">☀️</span>
                        <h4 className="text-gray-800 text-sm">Makan Siang</h4>
                      </div>
                      <p className="text-sm text-gray-600 pl-7">{item.lunch}</p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">🌙</span>
                        <h4 className="text-gray-800 text-sm">Makan Malam</h4>
                      </div>
                      <p className="text-sm text-gray-600 pl-7">{item.dinner}</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white rounded-2xl shadow-md p-6 text-center text-gray-500">
                Belum ada catatan pola makan
              </div>
            )}

            {/* Add Food Log Button */}
            <button
              onClick={() => {
                localStorage.setItem("managementTab", "diet");
                navigate("/management");
              }}
              className="w-full bg-gradient-to-r from-[#0891b2] to-[#10b981] text-white py-4 rounded-xl hover:shadow-lg transition-all duration-200 hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              Catat Makan Hari Ini
            </button>
          </Tabs.Content>
        </Tabs.Root>
      </div>
    </div>
  );
}
