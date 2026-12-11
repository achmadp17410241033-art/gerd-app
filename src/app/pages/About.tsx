import { useNavigate } from "react-router";
import { ChevronLeft, Activity, Heart, Users, Shield, Mail, Phone } from "lucide-react";

export function About() {
  const navigate = useNavigate();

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
          <h1 className="text-white mb-2">Tentang Aplikasi</h1>
          <p className="text-white/90 text-sm">
            Informasi tentang GerdMobile
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-lg mx-auto px-6 mt-6 space-y-5">
        {/* Logo Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#0891b2] to-[#10b981] rounded-full mb-4">
            <Activity className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-gray-800 mb-2">GerdMobile</h2>
          <p className="text-gray-600 text-sm mb-2">
            Sistem Deteksi Dini GERD
          </p>
          <p className="text-xs text-gray-500">Versi 1.0.0</p>
        </div>

        {/* About Description */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-[#0891b2] to-[#10b981] rounded-xl flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-gray-800">Tentang Kami</h3>
          </div>

          <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
            <p>
              <strong>GerdMobile</strong> adalah aplikasi mobile untuk skrining dan
              manajemen GERD (Gastroesophageal Reflux Disease) yang dikembangkan
              sebagai bagian dari Sistem Informasi Kesehatan di Fasilitas Kesehatan.
            </p>

            <p>
              Aplikasi ini dirancang untuk membantu pengguna melakukan deteksi dini
              risiko GERD melalui kuesioner GERD-Q yang telah tervalidasi secara
              klinis, serta memberikan panduan manajemen pola makan, pengingat obat,
              dan edukasi kesehatan.
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-[#10b981] to-[#14b8a6] rounded-xl flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-gray-800">Fitur Utama</h3>
          </div>

          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <div className="w-2 h-2 bg-[#0891b2] rounded-full mt-2"></div>
              <div>
                <p className="text-gray-800">Skrining GERD-Q</p>
                <p className="text-xs text-gray-600">
                  Deteksi risiko GERD dengan kuesioner tervalidasi
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <div className="w-2 h-2 bg-[#0891b2] rounded-full mt-2"></div>
              <div>
                <p className="text-gray-800">Manajemen Pola Makan</p>
                <p className="text-xs text-gray-600">
                  Catat dan kelola pola makan sehari-hari
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <div className="w-2 h-2 bg-[#0891b2] rounded-full mt-2"></div>
              <div>
                <p className="text-gray-800">Pengingat Obat</p>
                <p className="text-xs text-gray-600">
                  Atur jadwal dan pengingat konsumsi obat
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <div className="w-2 h-2 bg-[#0891b2] rounded-full mt-2"></div>
              <div>
                <p className="text-gray-800">Riwayat & Grafik Trend</p>
                <p className="text-xs text-gray-600">
                  Pantau perkembangan kondisi kesehatan Anda
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <div className="w-2 h-2 bg-[#0891b2] rounded-full mt-2"></div>
              <div>
                <p className="text-gray-800">Edukasi Kesehatan</p>
                <p className="text-xs text-gray-600">
                  Informasi dan tips mengelola GERD
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <div className="w-2 h-2 bg-[#0891b2] rounded-full mt-2"></div>
              <div>
                <p className="text-gray-800">Kontak Fasyankes</p>
                <p className="text-xs text-gray-600">
                  Temukan fasilitas kesehatan terdekat
                </p>
              </div>
            </li>
          </ul>
        </div>

        {/* Privacy & Security */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-[#f59e0b] to-[#f97316] rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-gray-800">Privasi & Keamanan</h3>
          </div>

          <p className="text-sm text-gray-700 leading-relaxed">
            GerdMobile berkomitmen untuk melindungi data pribadi dan kesehatan Anda
            sesuai dengan peraturan perundangan yang berlaku. Semua data dienkripsi
            dan hanya dapat diakses oleh tenaga kesehatan yang berwenang.
          </p>
        </div>

        {/* Contact */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-gray-800 mb-4">Hubungi Kami</h3>

          <div className="space-y-3">
            <a
              href="mailto:support@gerdmobile.com"
              className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <Mail className="w-5 h-5 text-[#0891b2]" />
              <div>
                <p className="text-sm text-gray-800">Email</p>
                <p className="text-xs text-gray-600">support@gerdmobile.com</p>
              </div>
            </a>

            <a
              href="tel:+62215551234"
              className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <Phone className="w-5 h-5 text-[#0891b2]" />
              <div>
                <p className="text-sm text-gray-800">Telepon</p>
                <p className="text-xs text-gray-600">+62 21 5551 234</p>
              </div>
            </a>
          </div>
        </div>

        {/* Credits */}
        <div className="bg-gradient-to-r from-[#e0f2fe] to-[#d1fae5] rounded-2xl p-5 border border-[#0891b2]/20 text-center">
          <p className="text-xs text-gray-600 leading-relaxed">
            Dikembangkan dengan ❤️ untuk meningkatkan kualitas layanan kesehatan
            di Indonesia
          </p>
          <p className="text-xs text-gray-500 mt-2">
            © 2026 GerdMobile. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
