import { useState } from "react";
import { useNavigate } from "react-router";
import { ChevronLeft, Lock, CheckCircle2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export function ChangePassword() {
  const navigate = useNavigate();
  const { updatePassword } = useAuth();
  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validation
    if (formData.newPassword !== formData.confirmPassword) {
      setError("Password baru dan konfirmasi password tidak cocok");
      return;
    }

    if (formData.newPassword.length < 6) {
      setError("Password baru minimal 6 karakter");
      return;
    }

    if (formData.oldPassword === formData.newPassword) {
      setError("Password baru harus berbeda dengan password lama");
      return;
    }

    // Update password
    const result = await updatePassword(formData.oldPassword, formData.newPassword);
    if (result.success) {
      setSuccess(true);
      setTimeout(() => {
        navigate("/profile");
      }, 2000);
    } else {
      setError(result.error || "Password lama tidak sesuai");
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-cyan-50 to-white flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-2xl p-8 text-center max-w-md w-full">
          <div className="w-20 h-20 bg-gradient-to-br from-[#10b981] to-[#14b8a6] rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-gray-800 mb-2">Password Berhasil Diubah!</h2>
          <p className="text-gray-600 text-sm">
            Password Anda telah berhasil diperbarui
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
          <h1 className="text-white mb-2">Ubah Password</h1>
          <p className="text-white/90 text-sm">
            Perbarui password akun Anda
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-lg mx-auto px-6 mt-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Old Password */}
            <div>
              <label htmlFor="oldPassword" className="block text-gray-700 mb-2 text-sm">
                Password Lama
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="oldPassword"
                  type="password"
                  value={formData.oldPassword}
                  onChange={(e) =>
                    setFormData({ ...formData, oldPassword: e.target.value })
                  }
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0891b2] focus:border-transparent text-sm"
                  placeholder="Masukkan password lama"
                  required
                />
              </div>
            </div>

            {/* New Password */}
            <div>
              <label htmlFor="newPassword" className="block text-gray-700 mb-2 text-sm">
                Password Baru
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="newPassword"
                  type="password"
                  value={formData.newPassword}
                  onChange={(e) =>
                    setFormData({ ...formData, newPassword: e.target.value })
                  }
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0891b2] focus:border-transparent text-sm"
                  placeholder="Masukkan password baru"
                  required
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Minimal 6 karakter</p>
            </div>

            {/* Confirm New Password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-gray-700 mb-2 text-sm">
                Konfirmasi Password Baru
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({ ...formData, confirmPassword: e.target.value })
                  }
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0891b2] focus:border-transparent text-sm"
                  placeholder="Konfirmasi password baru"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#0891b2] to-[#10b981] text-white py-4 rounded-xl hover:shadow-lg transition-all duration-200 hover:scale-[1.02]"
            >
              Ubah Password
            </button>
          </form>
        </div>

        {/* Security Tips */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 mt-6">
          <h4 className="text-gray-800 mb-2 text-sm">Tips Keamanan Password</h4>
          <ul className="space-y-2 text-xs text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-[#0891b2]">•</span>
              <span>Gunakan kombinasi huruf besar, huruf kecil, angka</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#0891b2]">•</span>
              <span>Jangan gunakan informasi pribadi yang mudah ditebak</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#0891b2]">•</span>
              <span>Ubah password secara berkala</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#0891b2]">•</span>
              <span>Jangan bagikan password Anda kepada siapapun</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
