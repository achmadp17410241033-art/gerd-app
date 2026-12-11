import { useNavigate } from "react-router";
import { User, LogOut, Mail, Phone, Award, Briefcase } from "lucide-react";
import BottomNav from "../BottomNav";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export default function DoctorProfile() {
  const navigate = useNavigate();

  const profile = {
    name: "Dr. Sarah Wijaya, Sp.PD",
    specialty: "Spesialis Penyakit Dalam",
    email: "sarah.wijaya@hospital.com",
    phone: "081234567890",
    license: "SIP.123/45678/2020",
    experience: "12 tahun",
  };

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-emerald-600 text-white px-6 py-8 shadow-lg">
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-4 shadow-lg">
            <User className="text-cyan-600" size={48} />
          </div>
          <h1 className="text-2xl mb-1">{profile.name}</h1>
          <p className="text-sm opacity-90">{profile.specialty}</p>
        </div>
      </div>

      <div className="px-4 py-6">
        {/* Profile Information */}
        <Card className="shadow-lg border-0 mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Informasi Profil</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-cyan-50 rounded-full flex items-center justify-center mr-4">
                <User className="text-cyan-600" size={24} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">Nama Lengkap</p>
                <p className="text-base text-gray-800">{profile.name}</p>
              </div>
            </div>

            <div className="flex items-center">
              <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center mr-4">
                <Briefcase className="text-emerald-600" size={24} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">Spesialisasi</p>
                <p className="text-base text-gray-800">{profile.specialty}</p>
              </div>
            </div>

            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center mr-4">
                <Mail className="text-purple-600" size={24} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">Email</p>
                <p className="text-base text-gray-800">{profile.email}</p>
              </div>
            </div>

            <div className="flex items-center">
              <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center mr-4">
                <Phone className="text-orange-600" size={24} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">No. HP</p>
                <p className="text-base text-gray-800">{profile.phone}</p>
              </div>
            </div>

            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mr-4">
                <Award className="text-blue-600" size={24} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">Nomor SIP</p>
                <p className="text-base text-gray-800">{profile.license}</p>
              </div>
            </div>

            <div className="flex items-center">
              <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mr-4">
                <Briefcase className="text-red-600" size={24} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">Pengalaman</p>
                <p className="text-base text-gray-800">{profile.experience}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Statistics */}
        <Card className="shadow-lg border-0 mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Statistik</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-2xl text-cyan-600 mb-1">48</div>
                <p className="text-xs text-gray-600">Total Pasien</p>
              </div>
              <div>
                <div className="text-2xl text-emerald-600 mb-1">156</div>
                <p className="text-xs text-gray-600">Skrining</p>
              </div>
              <div>
                <div className="text-2xl text-orange-600 mb-1">12</div>
                <p className="text-xs text-gray-600">Hari Ini</p>
              </div>
              <div>
                <div className="text-2xl text-purple-600 mb-1">34</div>
                <p className="text-xs text-gray-600">Rekomendasi</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Logout Button */}
        <Button
          onClick={handleLogout}
          variant="outline"
          className="w-full border-2 border-red-600 text-red-600 hover:bg-red-50 py-6"
        >
          <LogOut className="mr-2" size={20} />
          Keluar
        </Button>
      </div>

      <BottomNav userType="doctor" />
    </div>
  );
}
