import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Mail, Lock, Eye, EyeOff, Chrome, CreditCard, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export function Login() {
  const navigate = useNavigate();
  const { login, loginWithGoogle, loginWithJKN, savedCredentials } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // JKN Modal state
  const [showJKNModal, setShowJKNModal] = useState(false);
  const [jknNIK, setJknNIK] = useState("");
  const [jknName, setJknName] = useState("");
  const [jknError, setJknError] = useState("");

  // Load saved credentials on mount
  useEffect(() => {
    if (savedCredentials) {
      setEmail(savedCredentials.email);
      setPassword(savedCredentials.password);
      setRememberMe(true);
    }
  }, [savedCredentials]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    setError("");
    setIsLoading(true);

    try {
      const result = await login(email, password, rememberMe);
      if (result.success) {
        navigate("/");
      } else {
        setError(result.error || "Email/No. HP atau password salah");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    const result = await loginWithGoogle();
    if (!result.success) {
      setError(result.error || "Gagal login dengan Google");
    }
  };

  const handleJKNSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setJknError("");
    if (jknNIK.length !== 16) {
      setJknError("NIK harus 16 digit");
      return;
    }
    if (!jknName.trim()) {
      setJknError("Nama lengkap harus diisi");
      return;
    }
    const success = loginWithJKN(jknNIK, jknName);
    if (success) {
      setShowJKNModal(false);
      navigate("/");
    } else {
      setJknError("NIK tidak valid atau tidak terdaftar di JKN");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0891b2] via-[#10b981] to-[#06b6d4] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full shadow-lg mb-4">
            <img
              src="https://img.freepik.com/vektor-premium/logo-lambung-yang-disertai-dengan-konsep-daun_11481-1295.jpg"
              alt="Logo GerdMobile"
              className="w-20 h-20 object-contain rounded-full"
            />
          </div>
          <h1 className="text-white mb-2">GerdMobile</h1>
          <p className="text-white/90 text-sm">Sistem Deteksi Dini GERD</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <h2 className="text-center text-gray-800 mb-6">Masuk ke Akun Anda</h2>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-gray-700 mb-2 text-sm font-medium">
                Email / No. HP
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="email"
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0891b2] focus:border-transparent"
                  placeholder="Masukkan email atau no. HP"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-gray-700 mb-2 text-sm font-medium">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0891b2] focus:border-transparent"
                  placeholder="Masukkan password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember Me + Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-[#0891b2] focus:ring-[#0891b2] cursor-pointer"
                />
                <span className="text-sm text-gray-600">Ingat saya</span>
              </label>
              <button
                type="button"
                className="text-sm text-[#0891b2] hover:text-[#06b6d4]"
              >
                Lupa password?
              </button>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#0891b2] to-[#10b981] text-white py-3 rounded-xl hover:shadow-lg transition-all duration-200 hover:scale-[1.02] font-medium"
            >
              Masuk
            </button>
          </form>

          {/* Divider */}
          <div className="my-5 flex items-center gap-3">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400 font-medium">ATAU MASUK DENGAN</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Social Login Buttons */}
          <div className="grid grid-cols-2 gap-3">
            {/* Google Login */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="flex items-center justify-center gap-2 py-2.5 px-4 border-2 border-gray-200 rounded-xl hover:border-[#0891b2] hover:bg-blue-50 transition-all duration-200"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              <span className="text-sm font-medium text-gray-700">Google</span>
            </button>

            {/* JKN / BPJS Login */}
            <button
              type="button"
              onClick={() => setShowJKNModal(true)}
              className="flex items-center justify-center gap-2 py-2.5 px-4 border-2 border-gray-200 rounded-xl hover:border-[#0891b2] hover:bg-green-50 transition-all duration-200"
            >
              <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <img
                  src="/mobile-jkn-logo.png"
                  alt="Logo Mobile JKN"
                  className="h-6 w-6 rounded-full object-contain"
                />
                Mobile JKN
              </span>
            </button>
          </div>

          {/* Register Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              Belum punya akun?{" "}
              <button
                type="button"
                onClick={() => navigate("/register")}
                className="text-[#0891b2] hover:text-[#06b6d4] font-semibold underline"
              >
                Daftar Sekarang
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* JKN Modal */}
      {showJKNModal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={(e) => { if (e.target === e.currentTarget) setShowJKNModal(false); }}
        >
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <CreditCard className="w-4 h-4 text-[#00A651]" />
                </div>
                <h3 className="font-semibold text-gray-800">Login via JKN / BPJS</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowJKNModal(false)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-gray-500 mb-4 bg-green-50 p-3 rounded-xl border border-green-100">
              Masuk menggunakan NIK (Nomor Induk Kependudukan) yang terdaftar di BPJS Kesehatan.
            </p>

            {jknError && (
              <div className="mb-3 p-3 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-xs text-red-600">{jknError}</p>
              </div>
            )}

            <form onSubmit={handleJKNSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1 font-medium">NIK (16 digit)</label>
                <input
                  type="tel"
                  value={jknNIK}
                  onChange={(e) => setJknNIK(e.target.value.replace(/\D/g, "").slice(0, 16))}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0891b2] text-sm tracking-widest"
                  placeholder="3201234567890001"
                  required
                />
                <p className="text-xs text-gray-400 mt-1">{jknNIK.length}/16 digit</p>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1 font-medium">Nama Lengkap (sesuai KTP)</label>
                <input
                  type="text"
                  value={jknName}
                  onChange={(e) => setJknName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0891b2] text-sm"
                  placeholder="Masukkan nama sesuai KTP"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#00A651] to-[#0891b2] text-white py-2.5 rounded-xl hover:shadow-lg transition-all font-medium text-sm"
              >
                Masuk dengan JKN
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
