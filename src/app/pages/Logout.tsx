import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { LogOut, CheckCircle2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export function Logout() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(true);

  useEffect(() => {
    // Simulate logout process
    let redirectTimer: ReturnType<typeof setTimeout>;
    const timer = setTimeout(() => {
      setIsLoggingOut(false);
      // End the active session while keeping registered accounts and remembered login data.
      logout();

      // Redirect to login after 1.5 seconds
      redirectTimer = setTimeout(() => {
        navigate("/login", { replace: true });
      }, 1500);
    }, 1500);

    return () => {
      clearTimeout(timer);
      clearTimeout(redirectTimer);
    };
  }, [logout, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0891b2] via-[#10b981] to-[#06b6d4] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-2xl p-8 text-center">
          {isLoggingOut ? (
            <>
              <div className="w-20 h-20 bg-gradient-to-br from-[#0891b2] to-[#10b981] rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                <LogOut className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-gray-800 mb-2">Sedang Keluar...</h2>
              <p className="text-gray-600 text-sm">
                Mohon tunggu sebentar
              </p>
            </>
          ) : (
            <>
              <div className="w-20 h-20 bg-gradient-to-br from-[#10b981] to-[#14b8a6] rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-gray-800 mb-2">Berhasil Keluar</h2>
              <p className="text-gray-600 text-sm mb-4">
                Terima kasih telah menggunakan GerdMobile
              </p>
              <div className="text-xs text-gray-500">
                Anda akan diarahkan ke halaman login...
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
