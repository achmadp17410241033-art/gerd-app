import { useNavigate } from "react-router";
import { ChevronLeft, Shield, Lock, Eye, FileText, CheckCircle2 } from "lucide-react";

export function Privacy() {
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
          <h1 className="text-white mb-2">Privasi & Keamanan</h1>
          <p className="text-white/90 text-sm">
            Kebijakan privasi dan keamanan data Anda
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-lg mx-auto px-6 mt-6 space-y-5">
        {/* Privacy Policy */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-[#0891b2] to-[#10b981] rounded-xl flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-gray-800">Kebijakan Privasi</h3>
          </div>

          <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
            <div>
              <h4 className="text-gray-800 mb-2">1. Pengumpulan Data</h4>
              <p className="text-gray-600">
                Kami mengumpulkan data pribadi Anda seperti nama, umur, jenis kelamin,
                dan data kesehatan (hasil skrining GERD, gejala, pola makan) untuk
                memberikan layanan kesehatan yang optimal.
              </p>
            </div>

            <div>
              <h4 className="text-gray-800 mb-2">2. Penggunaan Data</h4>
              <p className="text-gray-600">
                Data Anda digunakan untuk:
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1 text-gray-600">
                <li>Memberikan rekomendasi kesehatan personal</li>
                <li>Memantau perkembangan kondisi GERD Anda</li>
                <li>Memfasilitasi konsultasi dengan tenaga kesehatan</li>
                <li>Meningkatkan kualitas layanan aplikasi</li>
              </ul>
            </div>

            <div>
              <h4 className="text-gray-800 mb-2">3. Kerahasiaan Data</h4>
              <p className="text-gray-600">
                Sesuai dengan UU No. 29 Tahun 2004 tentang Praktik Kedokteran dan
                Permenkes tentang Rekam Medis Elektronik, kami menjamin kerahasiaan
                data kesehatan Anda.
              </p>
            </div>

            <div>
              <h4 className="text-gray-800 mb-2">4. Hak Pengguna</h4>
              <p className="text-gray-600">
                Anda memiliki hak untuk mengakses, mengubah, atau menghapus data
                pribadi Anda kapan saja melalui menu profil.
              </p>
            </div>
          </div>
        </div>

        {/* Data Security */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-[#10b981] to-[#14b8a6] rounded-xl flex items-center justify-center">
              <Lock className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-gray-800">Keamanan Data</h3>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-emerald-50 rounded-xl">
              <CheckCircle2 className="w-5 h-5 text-[#10b981] flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-gray-800 text-sm mb-1">Enkripsi Data</h4>
                <p className="text-xs text-gray-600">
                  Semua data dienkripsi menggunakan standar SSL/TLS 256-bit
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-emerald-50 rounded-xl">
              <CheckCircle2 className="w-5 h-5 text-[#10b981] flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-gray-800 text-sm mb-1">Server Aman</h4>
                <p className="text-xs text-gray-600">
                  Data disimpan di server terenkripsi dengan backup rutin
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-emerald-50 rounded-xl">
              <CheckCircle2 className="w-5 h-5 text-[#10b981] flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-gray-800 text-sm mb-1">Akses Terbatas</h4>
                <p className="text-xs text-gray-600">
                  Hanya tenaga kesehatan yang berwenang dapat mengakses data Anda
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-emerald-50 rounded-xl">
              <CheckCircle2 className="w-5 h-5 text-[#10b981] flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-gray-800 text-sm mb-1">Audit Log</h4>
                <p className="text-xs text-gray-600">
                  Semua akses data tercatat dan dapat dilacak
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Data Access */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-[#f59e0b] to-[#f97316] rounded-xl flex items-center justify-center">
              <Eye className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-gray-800">Siapa yang Mengakses Data?</h3>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-[#0891b2] rounded-full mt-2"></div>
              <div>
                <p className="text-gray-800">Anda (Pemilik Akun)</p>
                <p className="text-xs text-gray-600">Akses penuh ke semua data pribadi</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-[#0891b2] rounded-full mt-2"></div>
              <div>
                <p className="text-gray-800">Dokter/Tenaga Kesehatan</p>
                <p className="text-xs text-gray-600">
                  Hanya data medis untuk keperluan diagnosis dan perawatan
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-[#0891b2] rounded-full mt-2"></div>
              <div>
                <p className="text-gray-800">Admin Sistem</p>
                <p className="text-xs text-gray-600">
                  Akses terbatas untuk pengelolaan teknis sistem
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Informed Consent */}
        <div className="bg-gradient-to-r from-[#e0f2fe] to-[#d1fae5] rounded-2xl p-5 border border-[#0891b2]/20">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
              <Shield className="w-5 h-5 text-[#0891b2]" />
            </div>
            <div>
              <h4 className="text-gray-800 mb-2 text-sm">Persetujuan Informasi</h4>
              <p className="text-xs text-gray-600 leading-relaxed mb-3">
                Dengan menggunakan aplikasi GerdMobile, Anda menyetujui bahwa data
                kesehatan Anda akan digunakan sesuai dengan kebijakan privasi di atas
                dan peraturan perundangan yang berlaku.
              </p>
              <p className="text-xs text-gray-600 leading-relaxed">
                GerdMobile tidak bertanggung jawab atas penyalahgunaan data oleh pihak
                ketiga yang tidak berwenang di luar kendali sistem kami.
              </p>
            </div>
          </div>
        </div>

        {/* Contact for Privacy Issues */}
        <div className="bg-white rounded-2xl shadow-lg p-5 text-center">
          <p className="text-sm text-gray-600 mb-3">
            Pertanyaan tentang privasi dan keamanan data?
          </p>
          <button className="bg-gradient-to-r from-[#0891b2] to-[#10b981] text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all text-sm">
            Hubungi Tim Keamanan Data
          </button>
        </div>
      </div>
    </div>
  );
}
