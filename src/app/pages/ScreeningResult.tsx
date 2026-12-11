import { useLocation, useNavigate } from "react-router";
import {
  ChevronLeft,
  CheckCircle2,
  AlertTriangle,
  FileText,
  TrendingUp,
  Stethoscope,
  History,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { formatIndonesianDate, getLocalDateKey } from "../utils/date";
import { getScreeningRisk } from "../utils/screening";

export function ScreeningResult() {
  const location = useLocation();
  const navigate = useNavigate();
  const { getLatestScreening } = useAuth();
  const latestScreening = getLatestScreening();
  const score = location.state?.score ?? latestScreening?.score ?? 0;
  const resultDate = location.state?.date ?? latestScreening?.date ?? getLocalDateKey();

  // Determine risk level based on score
  const getRiskLevel = (score: number) => {
    const risk = getScreeningRisk(score);
    if (risk === "Rendah") {
      return {
        level: "Rendah",
        color: "#10b981",
        bgColor: "#d1fae5",
        icon: CheckCircle2,
        description:
          "Risiko GERD Anda rendah. Tetap jaga pola hidup sehat untuk mencegah GERD.",
        recommendations: [
          "Pertahankan pola makan sehat",
          "Olahraga teratur minimal 30 menit/hari",
          "Hindari makan larut malam",
          "Kurangi konsumsi makanan pedas dan asam",
        ],
      };
    } else if (risk === "Sedang") {
      return {
        level: "Sedang",
        color: "#f59e0b",
        bgColor: "#fef3c7",
        icon: AlertTriangle,
        description:
          "Anda memiliki risiko GERD sedang. Disarankan untuk berkonsultasi dengan dokter dan mengatur pola makan.",
        recommendations: [
          "Konsultasi dengan dokter untuk pemeriksaan lebih lanjut",
          "Hindari makanan pemicu GERD (pedas, asam, berlemak)",
          "Makan dalam porsi kecil tapi sering",
          "Tidur dengan posisi kepala lebih tinggi",
          "Hindari alkohol dan rokok",
        ],
      };
    } else {
      return {
        level: "Tinggi",
        color: "#ef4444",
        bgColor: "#fee2e2",
        icon: AlertTriangle,
        description:
          "Risiko GERD Anda tinggi. Segera konsultasi dengan dokter untuk diagnosis dan penanganan lebih lanjut.",
        recommendations: [
          "SEGERA konsultasi dengan dokter spesialis",
          "Ikuti pengobatan yang diresepkan dokter",
          "Hindari semua makanan pemicu GERD",
          "Jangan berbaring langsung setelah makan",
          "Pertimbangkan pemeriksaan endoskopi",
          "Catat semua gejala yang dialami",
        ],
      };
    }
  };

  const riskData = getRiskLevel(score);
  const Icon = riskData.icon;

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 to-white pb-6">
      {/* Header */}
      <div
        className="pt-12 pb-8 px-6 rounded-b-[2rem] shadow-lg"
        style={{
          background: `linear-gradient(135deg, ${riskData.color} 0%, ${riskData.color}dd 100%)`,
        }}
      >
        <div className="max-w-lg mx-auto">
          <button
            onClick={() => navigate("/")}
            className="text-white mb-4 flex items-center gap-2 hover:gap-3 transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Ke Dashboard</span>
          </button>
          <h1 className="text-white mb-2">Hasil Skrining GERD-Q</h1>
          <p className="text-white/90 text-sm">{formatIndonesianDate(resultDate)}</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-lg mx-auto px-6 -mt-4">
        {/* Result Card */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          {/* Score Circle */}
          <div className="flex flex-col items-center mb-6">
            <div
              className="w-32 h-32 rounded-full flex flex-col items-center justify-center mb-4"
              style={{ backgroundColor: riskData.bgColor }}
            >
              <Icon className="w-12 h-12 mb-2" style={{ color: riskData.color }} />
              <span className="text-3xl" style={{ color: riskData.color }}>
                {score}
              </span>
              <span className="text-xs text-gray-600">Skor Total</span>
            </div>

            <div className="text-center">
              <h2
                className="mb-2"
                style={{ color: riskData.color }}
              >
                Risiko GERD: {riskData.level}
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                {riskData.description}
              </p>
            </div>
          </div>

          {/* Risk Indicator */}
          <div className="bg-gray-50 rounded-xl p-4 mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-600">Skala Risiko</span>
              <span className="text-xs" style={{ color: riskData.color }}>
                {riskData.level}
              </span>
            </div>
            <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="absolute h-full rounded-full transition-all duration-500"
                style={{
                  width: `${(score / 24) * 100}%`,
                  backgroundColor: riskData.color,
                }}
              />
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-[10px] text-[#10b981]">Rendah</span>
              <span className="text-[10px] text-[#f59e0b]">Sedang</span>
              <span className="text-[10px] text-[#ef4444]">Tinggi</span>
            </div>
          </div>
        </div>

        {/* Recommendations Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-[#0891b2] to-[#10b981] rounded-xl flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-gray-800">Rekomendasi</h3>
          </div>

          <ul className="space-y-3">
            {riskData.recommendations.map((rec, index) => (
              <li key={index} className="flex items-start gap-3">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ backgroundColor: riskData.bgColor }}
                >
                  <span className="text-xs" style={{ color: riskData.color }}>
                    {index + 1}
                  </span>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">{rec}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 mb-6">
          <button
            onClick={() => {
              alert("Hasil skrining sudah tersimpan di riwayat.");
              navigate("/");
            }}
            className="w-full bg-gradient-to-r from-[#0891b2] to-[#10b981] text-white py-4 rounded-xl hover:shadow-lg transition-all duration-200 hover:scale-[1.02] flex items-center justify-center gap-2"
          >
            <TrendingUp className="w-5 h-5" />
            Simpan Hasil
          </button>

          {/* Show contact doctor button for medium and high risk */}
          {score > 7 && (
            <button
              onClick={() => navigate("/contact-doctor")}
              className="w-full bg-gradient-to-r from-[#0891b2] to-[#10b981] text-white py-4 rounded-xl hover:shadow-lg transition-all duration-200 hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              <Stethoscope className="w-5 h-5" />
              Hubungi Dokter Terdekat
            </button>
          )}

          <button
            onClick={() => navigate("/history")}
            className="w-full bg-white border-2 border-[#0891b2] text-[#0891b2] py-4 rounded-xl hover:bg-[#e0f2fe] transition-all duration-200 flex items-center justify-center gap-2"
          >
            <History className="w-5 h-5" />
            Lihat Riwayat
          </button>
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
          <p className="text-sm text-blue-800 leading-relaxed">
            <strong>Catatan:</strong> Hasil skrining ini bersifat indikatif dan tidak
            menggantikan diagnosis medis. Untuk diagnosis yang akurat, silakan
            berkonsultasi dengan dokter.
          </p>
        </div>
      </div>
    </div>
  );
}
