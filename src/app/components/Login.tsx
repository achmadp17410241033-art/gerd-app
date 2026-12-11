import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Activity } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState<"patient" | "doctor" | "admin">("patient");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock authentication - redirect based on user type
    if (userType === "patient") {
      navigate("/patient/dashboard");
    } else if (userType === "doctor") {
      navigate("/doctor/dashboard");
    } else {
      navigate("/admin/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-cyan-50 via-white to-emerald-50 px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-cyan-600 to-emerald-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
            <Activity className="text-white" size={40} strokeWidth={2.5} />
          </div>
          <h1 className="text-3xl text-gray-800 mb-1">GerdMobile</h1>
          <p className="text-gray-600 text-center">Sistem Deteksi & Manajemen GERD</p>
        </div>

        {/* Login Card */}
        <Card className="shadow-xl border-0">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl text-center text-gray-800">Login</CardTitle>
            <CardDescription className="text-center">
              Masukkan kredensial Anda untuk melanjutkan
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              {/* User Type Selection */}
              <div className="space-y-2">
                <Label htmlFor="userType">Tipe Pengguna</Label>
                <select
                  id="userType"
                  value={userType}
                  onChange={(e) => setUserType(e.target.value as "patient" | "doctor" | "admin")}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
                >
                  <option value="patient">Pasien</option>
                  <option value="doctor">Tenaga Kesehatan</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email">Email / No HP</Label>
                <Input
                  id="email"
                  type="text"
                  placeholder="Masukkan email atau nomor HP"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="border-gray-300 focus:border-cyan-500 focus:ring-cyan-500"
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="border-gray-300 focus:border-cyan-500 focus:ring-cyan-500"
                />
              </div>

              {/* Forgot Password */}
              <div className="text-right">
                <a href="#" className="text-sm text-cyan-600 hover:text-cyan-700">
                  Lupa password?
                </a>
              </div>

              {/* Login Button */}
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-700 hover:to-emerald-700 text-white py-6"
              >
                Login
              </Button>

              {/* Register Link */}
              <div className="text-center pt-2">
                <span className="text-gray-600">Belum punya akun? </span>
                <Link to="/register" className="text-cyan-600 hover:text-cyan-700">
                  Daftar Akun
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>

        <p className="text-center text-gray-500 text-sm mt-6">
          © 2026 GerdMobile. All rights reserved.
        </p>
      </div>
    </div>
  );
}
