import { useNavigate } from "react-router";
import { ClipboardList, Apple, Bell, History, TrendingUp, AlertCircle, BookOpen, Stethoscope, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getLocalDateKey } from "../utils/date";

export function Dashboard() {
  const navigate = useNavigate();
  const { user, getTodaySymptom, getLatestScreening, meals } = useAuth();

  if (!user) {
    return null;
  }

  const todaySymptom = getTodaySymptom();
  const latestScreening = getLatestScreening();
  const today = getLocalDateKey();
  const todayMeals = meals.filter((m) => m.date === today && m.userId === user.id);

  // Analyze meal pattern
  const analyzeMealPattern = () => {
    if (todayMeals.length === 0) {
      return null;
    }
    
    const gerdFriendlyCount = todayMeals.filter(m => m.isGERDFriendly).length;
    const percentage = (gerdFriendlyCount / todayMeals.length) * 100;
    
    return {
      total: todayMeals.length,
      gerdFriendly: gerdFriendlyCount,
      percentage,
      status: percentage >= 80 ? "good" : percentage >= 50 ? "fair" : "poor"
    };
  };

  const mealPattern = analyzeMealPattern();

  // Get greeting based on gender
  const getGreeting = () => {
    const hour = new Date().getHours();
    let timeGreeting = "Selamat Datang";
    if (hour < 12) {
      timeGreeting = "Selamat Pagi";
    } else if (hour < 15) {
      timeGreeting = "Selamat Siang";
    } else if (hour < 18) {
      timeGreeting = "Selamat Sore";
    } else {
      timeGreeting = "Selamat Malam";
    }

    const title = user.gender === "Laki-laki" ? "Tuan" : "Nyonya";
    return `${timeGreeting}, ${title} ${user.name}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0891b2] to-[#10b981] pt-12 pb-24 px-6 rounded-b-[2rem]">
        <div className="max-w-lg mx-auto">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h1 className="text-white mb-1">{getGreeting()}</h1>
              <p className="text-white/90 text-sm">
                Pantau kesehatan Anda setiap hari
              </p>
            </div>
            <button
              onClick={() => navigate("/profile")}
              className="w-14 h-14 bg-white rounded-full flex items-center justify-center flex-shrink-0 shadow-lg hover:scale-105 transition-transform overflow-hidden"
            >
              {user.profileImage ? (
                <img
                  src={user.profileImage}
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-7 h-7 text-[#0891b2]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-lg mx-auto px-6 -mt-16">
        {/* Status Card */}
        <div className="bg-white rounded-2xl shadow-lg p-5 mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-gray-800">Status Terakhir</h3>
            <TrendingUp className="w-5 h-5 text-[#10b981]" />
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-[#10b981] rounded-full"></div>
            <div>
              <p className="text-sm text-gray-600">Risiko GERD</p>
              <p className="text-[#10b981]">{latestScreening?.risk || "Rendah"}</p>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-gray-100">
            <p className="text-xs text-gray-500">
              Terakhir diukur: {latestScreening?.date ? new Date(latestScreening.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : "Belum pernah"}
            </p>
          </div>
        </div>

        {/* Contact Doctor Card - Moved here */}
        <button
          onClick={() => navigate("/contact-doctor")}
          className="w-full bg-gradient-to-r from-[#0891b2] to-[#10b981] rounded-2xl shadow-lg p-5 mb-6 hover:shadow-xl transition-all hover:scale-[1.02] text-left"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
              <Stethoscope className="w-7 h-7 text-[#0891b2]" />
            </div>
            <div className="flex-1">
              <h3 className="text-white mb-1">Konsultasi dengan Dokter</h3>
              <p className="text-white/90 text-sm">
                Temukan fasyankes terdekat untuk konsultasi GERD
              </p>
            </div>
          </div>
        </button>

        {/* Quick Menu Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            onClick={() => navigate("/screening")}
            className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition-shadow text-left"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#0891b2] to-[#06b6d4] rounded-xl flex items-center justify-center mb-3">
              <ClipboardList className="w-6 h-6 text-white" />
            </div>
            <h4 className="text-gray-800 mb-1 text-sm">Skrining GERD-Q</h4>
            <p className="text-xs text-gray-500">Deteksi risiko GERD</p>
          </button>

          <button
            onClick={() => {
              localStorage.setItem("managementTab", "diet");
              navigate("/management");
            }}
            className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition-shadow text-left"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#10b981] to-[#14b8a6] rounded-xl flex items-center justify-center mb-3">
              <Apple className="w-6 h-6 text-white" />
            </div>
            <h4 className="text-gray-800 mb-1 text-sm">Pola Makan</h4>
            <p className="text-xs text-gray-500">Kelola pola makan</p>
          </button>

          <button
            onClick={() => {
              localStorage.setItem("managementTab", "medicine");
              navigate("/management");
            }}
            className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition-shadow text-left"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#f59e0b] to-[#f97316] rounded-xl flex items-center justify-center mb-3">
              <Bell className="w-6 h-6 text-white" />
            </div>
            <h4 className="text-gray-800 mb-1 text-sm">Pengingat Obat</h4>
            <p className="text-xs text-gray-500">Atur jadwal obat</p>
          </button>

          <button
            onClick={() => navigate("/history")}
            className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition-shadow text-left"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#8b5cf6] to-[#6366f1] rounded-xl flex items-center justify-center mb-3">
              <History className="w-6 h-6 text-white" />
            </div>
            <h4 className="text-gray-800 mb-1 text-sm">Riwayat Gejala</h4>
            <p className="text-xs text-gray-500">Lihat riwayat</p>
          </button>
        </div>

        {/* Meal Pattern Analysis Card */}
        {mealPattern && (
          <div className="bg-white rounded-2xl shadow-lg p-5 mb-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-gray-800">Analisis Pola Makan Hari Ini</h3>
              <Apple className={`w-5 h-5 ${
                mealPattern.status === "good" ? "text-[#10b981]" : 
                mealPattern.status === "fair" ? "text-[#f59e0b]" : 
                "text-[#ef4444]"
              }`} />
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600">Makanan Dicatat</span>
                  <span className="text-sm text-gray-800">{mealPattern.total} item</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">GERD-Friendly</span>
                  <span className={`text-sm ${
                    mealPattern.status === "good" ? "text-[#10b981]" : 
                    mealPattern.status === "fair" ? "text-[#f59e0b]" : 
                    "text-[#ef4444]"
                  }`}>
                    {mealPattern.gerdFriendly}/{mealPattern.total} ({Math.round(mealPattern.percentage)}%)
                  </span>
                </div>
              </div>
              <div className="pt-3 border-t border-gray-100">
                <p className="text-xs text-gray-600">
                  {mealPattern.status === "good" && "✨ Bagus! Teruskan pola makan sehat Anda."}
                  {mealPattern.status === "fair" && "⚠️ Cukup baik, tapi bisa lebih baik lagi."}
                  {mealPattern.status === "poor" && "⛔ Perhatian! Terlalu banyak makanan pantangan."}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Education Banner */}
        <div className="bg-gradient-to-r from-[#e0f2fe] to-[#d1fae5] rounded-2xl p-5 mb-6 border border-[#0891b2]/20">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
              <BookOpen className="w-6 h-6 text-[#0891b2]" />
            </div>
            <div className="flex-1">
              <h4 className="text-gray-800 mb-1">Kenali GERD dan Pencegahannya</h4>
              <p className="text-sm text-gray-600 mb-3">
                Pelajari lebih lanjut tentang GERD, faktor risiko, dan cara mencegahnya
              </p>
              <button
                onClick={() => {
                  localStorage.setItem("managementTab", "education");
                  navigate("/management");
                }}
                className="inline-block text-sm text-[#0891b2] hover:text-[#06b6d4]"
              >
                Baca Sekarang →
              </button>
            </div>
          </div>
        </div>

        {/* Tips Card */}
        <div className="bg-white rounded-2xl shadow-md p-5 mb-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#f59e0b] flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-gray-800 mb-2">Tips Hari Ini</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                Hindari makan 2-3 jam sebelum tidur untuk mengurangi risiko refluks asam lambung
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
