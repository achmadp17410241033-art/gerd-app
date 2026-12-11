import { useLocation, useNavigate } from "react-router";
import { CheckCircle, AlertTriangle, XCircle, ArrowLeft, Save, History } from "lucide-react";
import BottomNav from "../BottomNav";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";

export default function ScreeningResult() {
  const navigate = useNavigate();
  const location = useLocation();
  const score = location.state?.score || 0;

  // Determine risk level based on score
  const getRiskLevel = (score: number) => {
    if (score <= 6) return { level: "Rendah", color: "emerald", icon: CheckCircle };
    if (score <= 12) return { level: "Sedang", color: "yellow", icon: AlertTriangle };
    return { level: "Tinggi", color: "red", icon: XCircle };
  };

  const risk = getRiskLevel(score);
  const RiskIcon = risk.icon;

  const getRecommendations = (level: string) => {
    if (level === "Rendah") {
      return [
        "Pertahankan pola hidup sehat",
        "Hindari makanan pemicu GERD",
        "Makan dalam porsi kecil tapi sering",
        "Olahraga teratur minimal 30 menit/hari",
        "Lakukan skrining ulang dalam 3 bulan",
      ];
    }
    if (level === "Sedang") {
      return [
        "Disarankan konsultasi dengan dokter",
        "Atur pola makan dan hindari makanan pemicu",
        "Hindari berbaring langsung setelah makan",
        "Tinggikan posisi kepala saat tidur",
        "Kurangi konsumsi kafein dan alkohol",
        "Kelola stres dengan baik",
      ];
    }
    return [
      "Segera konsultasi dengan dokter spesialis",
      "Hindari makanan dan minuman pemicu GERD",
      "Tidak berbaring minimal 3 jam setelah makan",
      "Tinggikan kepala tempat tidur 15-20 cm",
      "Hindari pakaian ketat di area perut",
      "Pertimbangkan untuk menurunkan berat badan jika berlebih",
      "Berhenti merokok jika Anda perokok",
    ];
  };

  const recommendations = getRecommendations(risk.level);

  const handleSave = () => {
    // Mock save functionality
    alert("Hasil skrining berhasil disimpan!");
    navigate("/patient/dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-emerald-600 text-white px-6 py-4 shadow-lg">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="mr-4">
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-xl">Hasil Skrining</h1>
            <p className="text-sm opacity-90">GERD-Q Assessment</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-6">
        {/* Result Card */}
        <Card className={`shadow-lg border-2 border-${risk.color}-200 mb-6`}>
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <div className={`w-24 h-24 rounded-full bg-${risk.color}-100 flex items-center justify-center mb-4`}>
                <RiskIcon className={`text-${risk.color}-600`} size={48} strokeWidth={2} />
              </div>
              <h2 className="text-2xl text-gray-800 mb-2">Hasil Skrining</h2>
              <div className="flex items-center mb-3">
                <span className="text-gray-600 mr-3">Skor Total:</span>
                <span className={`text-3xl text-${risk.color}-600`}>{score}</span>
                <span className="text-gray-500 ml-1">/18</span>
              </div>
              <Badge className={`bg-${risk.color}-100 text-${risk.color}-700 border border-${risk.color}-300 px-6 py-2 text-lg`}>
                Risiko {risk.level}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Interpretation */}
        <Card className="shadow-lg border-0 mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Interpretasi Hasil</CardTitle>
          </CardHeader>
          <CardContent>
            {risk.level === "Rendah" && (
              <p className="text-gray-700 leading-relaxed">
                Hasil skrining menunjukkan risiko GERD yang <strong>rendah</strong>. Anda memiliki sedikit atau tidak ada gejala GERD yang signifikan. Lanjutkan gaya hidup sehat Anda.
              </p>
            )}
            {risk.level === "Sedang" && (
              <p className="text-gray-700 leading-relaxed">
                Hasil skrining menunjukkan risiko GERD yang <strong>sedang</strong>. Anda mengalami beberapa gejala GERD yang perlu diperhatikan. Disarankan untuk berkonsultasi dengan dokter untuk evaluasi lebih lanjut.
              </p>
            )}
            {risk.level === "Tinggi" && (
              <p className="text-gray-700 leading-relaxed">
                Hasil skrining menunjukkan risiko GERD yang <strong>tinggi</strong>. Anda mengalami gejala GERD yang signifikan. Sangat disarankan untuk segera berkonsultasi dengan dokter spesialis untuk pemeriksaan dan penanganan lebih lanjut.
              </p>
            )}
          </CardContent>
        </Card>

        {/* Recommendations */}
        <Card className="shadow-lg border-0 mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Rekomendasi</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {recommendations.map((rec, index) => (
                <li key={index} className="flex items-start">
                  <div className={`w-6 h-6 rounded-full bg-${risk.color}-100 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0`}>
                    <span className={`text-${risk.color}-600 text-xs`}>{index + 1}</span>
                  </div>
                  <span className="text-gray-700 text-sm flex-1">{rec}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            onClick={handleSave}
            className="w-full bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-700 hover:to-emerald-700 text-white py-6"
          >
            <Save className="mr-2" size={20} />
            Simpan Hasil
          </Button>
          <Button
            onClick={() => navigate("/patient/history")}
            variant="outline"
            className="w-full border-2 border-cyan-600 text-cyan-600 hover:bg-cyan-50 py-6"
          >
            <History className="mr-2" size={20} />
            Lihat Riwayat
          </Button>
        </div>

        {/* Date Info */}
        <p className="text-center text-gray-500 text-sm mt-6">
          Tanggal Skrining: {new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
        </p>
      </div>

      <BottomNav userType="patient" />
    </div>
  );
}
