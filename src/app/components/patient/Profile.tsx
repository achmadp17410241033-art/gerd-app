import { useState } from "react";
import { useNavigate } from "react-router";
import { User, Edit2, LogOut, Mail, Calendar, Activity, Phone } from "lucide-react";
import BottomNav from "../BottomNav";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";

export default function Profile() {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Budi Santoso",
    age: "35",
    gender: "Laki-laki",
    email: "budi.santoso@email.com",
    phone: "081234567890",
    medicalHistory: "Gastritis, Hipertensi",
  });

  const [editedProfile, setEditedProfile] = useState(profile);

  const handleSave = () => {
    setProfile(editedProfile);
    setIsEditing(false);
  };

  const handleLogout = () => {
    // Mock logout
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
          <p className="text-sm opacity-90">{profile.email}</p>
        </div>
      </div>

      <div className="px-4 py-6">
        {/* Profile Information */}
        <Card className="shadow-lg border-0 mb-6">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Data Diri</CardTitle>
            <Dialog open={isEditing} onOpenChange={setIsEditing}>
              <DialogTrigger asChild>
                <Button variant="ghost" size="sm" className="text-cyan-600">
                  <Edit2 size={16} className="mr-2" />
                  Edit
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Edit Profil</DialogTitle>
                  <DialogDescription>
                    Perbarui informasi profil Anda
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="editName">Nama Lengkap</Label>
                    <Input
                      id="editName"
                      value={editedProfile.name}
                      onChange={(e) => setEditedProfile({ ...editedProfile, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="editAge">Umur</Label>
                    <Input
                      id="editAge"
                      value={editedProfile.age}
                      onChange={(e) => setEditedProfile({ ...editedProfile, age: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="editGender">Jenis Kelamin</Label>
                    <select
                      id="editGender"
                      value={editedProfile.gender}
                      onChange={(e) => setEditedProfile({ ...editedProfile, gender: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    >
                      <option value="Laki-laki">Laki-laki</option>
                      <option value="Perempuan">Perempuan</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="editEmail">Email</Label>
                    <Input
                      id="editEmail"
                      type="email"
                      value={editedProfile.email}
                      onChange={(e) => setEditedProfile({ ...editedProfile, email: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="editPhone">No. HP</Label>
                    <Input
                      id="editPhone"
                      value={editedProfile.phone}
                      onChange={(e) => setEditedProfile({ ...editedProfile, phone: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="editHistory">Riwayat Penyakit</Label>
                    <Input
                      id="editHistory"
                      value={editedProfile.medicalHistory}
                      onChange={(e) => setEditedProfile({ ...editedProfile, medicalHistory: e.target.value })}
                    />
                  </div>
                  <Button
                    onClick={handleSave}
                    className="w-full bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-700 hover:to-emerald-700"
                  >
                    Simpan Perubahan
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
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
                <Calendar className="text-emerald-600" size={24} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">Umur</p>
                <p className="text-base text-gray-800">{profile.age} tahun</p>
              </div>
            </div>

            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mr-4">
                <User className="text-blue-600" size={24} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">Jenis Kelamin</p>
                <p className="text-base text-gray-800">{profile.gender}</p>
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
              <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mr-4">
                <Activity className="text-red-600" size={24} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">Riwayat Penyakit</p>
                <p className="text-base text-gray-800">{profile.medicalHistory}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Statistics Card */}
        <Card className="shadow-lg border-0 mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Statistik</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl text-cyan-600 mb-1">12</div>
                <p className="text-xs text-gray-600">Skrining</p>
              </div>
              <div>
                <div className="text-2xl text-emerald-600 mb-1">45</div>
                <p className="text-xs text-gray-600">Hari Aktif</p>
              </div>
              <div>
                <div className="text-2xl text-orange-600 mb-1">8</div>
                <p className="text-xs text-gray-600">Obat</p>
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

      <BottomNav userType="patient" />
    </div>
  );
}
