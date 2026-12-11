import { useState } from "react";
import { useNavigate } from "react-router";
import { ChevronLeft, MessageSquare, Star, Send, CheckCircle2 } from "lucide-react";

export function Feedback() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    category: "",
    rating: 0,
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const categories = [
    "Kemudahan Penggunaan",
    "Fitur Skrining GERD",
    "Manajemen Pola Makan",
    "Pengingat Obat",
    "Tampilan Aplikasi",
    "Bug/Kesalahan",
    "Saran Fitur Baru",
    "Lainnya",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Prepare email content
    const emailSubject = encodeURIComponent(`Feedback GerdMobile: ${formData.category}`);
    const emailBody = encodeURIComponent(
      `Kategori: ${formData.category}\n` +
      `Rating: ${formData.rating}/5\n\n` +
      `Pesan:\n${formData.message}\n\n` +
      `---\n` +
      `Dikirim dari GerdMobile`
    );
    
    // Open mail client - kirim ke email perancang
    window.location.href = `mailto:perancang.gerdmobile@gmail.com?subject=${emailSubject}&body=${emailBody}`;
    
    // Show success message
    setSubmitted(true);
    setTimeout(() => {
      navigate(-1);
    }, 2000);
  };

  const handleRatingClick = (rating: number) => {
    setFormData({ ...formData, rating });
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-cyan-50 to-white flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-2xl p-8 text-center max-w-md w-full">
          <div className="w-20 h-20 bg-gradient-to-br from-[#10b981] to-[#14b8a6] rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-gray-800 mb-2">Terima Kasih!</h2>
          <p className="text-gray-600 text-sm">
            Feedback Anda sangat membantu kami untuk meningkatkan kualitas GerdMobile
          </p>
        </div>
      </div>
    );
  }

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
          <h1 className="text-white mb-2">Feedback & Saran</h1>
          <p className="text-white/90 text-sm">
            Bantu kami meningkatkan layanan GerdMobile
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-lg mx-auto px-6 mt-6">
        {/* Info Card */}
        <div className="bg-gradient-to-r from-[#e0f2fe] to-[#d1fae5] rounded-2xl p-5 mb-6 border border-[#0891b2]/20">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
              <MessageSquare className="w-5 h-5 text-[#0891b2]" />
            </div>
            <div>
              <h3 className="text-gray-800 mb-1 text-sm">Suara Anda Penting</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Masukan dan saran Anda membantu kami mengembangkan aplikasi yang lebih
                baik untuk mendukung kesehatan Anda.
              </p>
            </div>
          </div>
        </div>

        {/* Feedback Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Category */}
          <div className="bg-white rounded-2xl shadow-lg p-5">
            <label className="block text-gray-800 mb-3">
              Kategori Feedback
            </label>
            <select
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0891b2] focus:border-transparent text-sm"
              required
            >
              <option value="">Pilih kategori</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Rating */}
          <div className="bg-white rounded-2xl shadow-lg p-5">
            <label className="block text-gray-800 mb-3">
              Tingkat Kepuasan Anda
            </label>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => handleRatingClick(star)}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-10 h-10 ${
                      star <= formData.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                </button>
              ))}
            </div>
            <div className="text-center mt-2">
              {formData.rating === 0 && (
                <p className="text-xs text-gray-500">Klik bintang untuk memberi nilai</p>
              )}
              {formData.rating === 1 && (
                <p className="text-xs text-red-600">Sangat Tidak Puas</p>
              )}
              {formData.rating === 2 && (
                <p className="text-xs text-orange-600">Tidak Puas</p>
              )}
              {formData.rating === 3 && (
                <p className="text-xs text-yellow-600">Cukup</p>
              )}
              {formData.rating === 4 && (
                <p className="text-xs text-[#10b981]">Puas</p>
              )}
              {formData.rating === 5 && (
                <p className="text-xs text-[#10b981]">Sangat Puas</p>
              )}
            </div>
          </div>

          {/* Message */}
          <div className="bg-white rounded-2xl shadow-lg p-5">
            <label className="block text-gray-800 mb-3">
              Pesan Feedback
            </label>
            <textarea
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0891b2] focus:border-transparent text-sm resize-none"
              rows={6}
              placeholder="Tuliskan feedback, saran, atau keluhan Anda di sini..."
              required
            />
            <p className="text-xs text-gray-500 mt-2">
              Minimal 10 karakter • {formData.message.length}/500
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={
              !formData.category ||
              formData.rating === 0 ||
              formData.message.length < 10
            }
            className={`w-full py-4 rounded-xl text-white transition-all duration-200 flex items-center justify-center gap-2 ${
              formData.category &&
              formData.rating > 0 &&
              formData.message.length >= 10
                ? "bg-gradient-to-r from-[#0891b2] to-[#10b981] hover:shadow-lg hover:scale-[1.02]"
                : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            <Send className="w-5 h-5" />
            Kirim Feedback
          </button>
        </form>

        {/* SUS Survey Link */}
        <div className="bg-white rounded-2xl shadow-lg p-5 mt-6 text-center">
          <h3 className="text-gray-800 mb-2 text-sm">Survey Kepuasan Pengguna</h3>
          <p className="text-xs text-gray-600 mb-4">
            Bantu kami dengan mengisi survei SUS (System Usability Scale)
          </p>
          <button className="bg-white border-2 border-[#0891b2] text-[#0891b2] px-6 py-2.5 rounded-xl hover:bg-[#e0f2fe] transition-all text-sm">
            Isi Survey SUS
          </button>
        </div>
      </div>
    </div>
  );
}