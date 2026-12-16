import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { ChevronLeft, User, Mail, Calendar, Edit2, LogOut, Shield, Heart, MessageSquare, Lock, Phone, Camera } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export function Profile() {
  const navigate = useNavigate();
  const { user, updateProfile, screeningResults, meals, symptoms } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    birthDate: user?.birthDate || "",
    gender: user?.gender || "Laki-laki" as "Laki-laki" | "Perempuan",
    medicalHistory: user?.medicalHistory || [],
    profileImage: user?.profileImage || "",
  });

  useEffect(() => {
    if (user) {
      setEditedProfile({
        name: user.name,
        email: user.email,
        phone: user.phone,
        birthDate: user.birthDate,
        gender: user.gender,
        medicalHistory: user.medicalHistory,
        profileImage: user.profileImage || "",
      });
    }
  }, [user]);

  if (!user) {
    return null;
  }

  const handleSave = async () => {
    await updateProfile({
      name: editedProfile.name,
      email: editedProfile.email,
      phone: editedProfile.phone,
      birthDate: editedProfile.birthDate,
      gender: editedProfile.gender,
      medicalHistory: editedProfile.medicalHistory,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProfile({
      name: user.name,
      email: user.email,
      phone: user.phone,
      birthDate: user.birthDate,
      gender: user.gender,
      medicalHistory: user.medicalHistory,
      profileImage: user.profileImage || "",
    });
    setIsEditing(false);
  };

  const calculateAge = (birthDate: string) => {
    if (!birthDate) return null;
    const today = new Date();
    const birth = new Date(birthDate);
    if (Number.isNaN(birth.getTime())) return null;
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const userScreenings = screeningResults.filter((result) => result.userId === user.id);
  const userNotes =
    meals.filter((meal) => meal.userId === user.id).length +
    symptoms.filter((symptom) => symptom.userId === user.id).length;
  const activeMonths = new Set(userScreenings.map((result) => result.date.slice(0, 7))).size;

  const handleMedicalHistoryChange = (value: string) => {
    const history = value.split("\n").filter((item) => item.trim() !== "");
    setEditedProfile({ ...editedProfile, medicalHistory: history });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const imageUrl = reader.result as string;
        setEditedProfile({ ...editedProfile, profileImage: imageUrl });
        await updateProfile({ profileImage: imageUrl });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 to-white pb-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0891b2] to-[#10b981] pt-12 pb-16 px-6 rounded-b-[2rem] shadow-lg">
        <div className="max-w-lg mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="text-white mb-4 flex items-center gap-2 hover:gap-3 transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Kembali</span>
          </button>
          <div className="flex flex-col items-center">
            <div className="relative w-24 h-24 mb-3">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg overflow-hidden">
                {user.profileImage ? (
                  <img
                    src={user.profileImage}
                    alt={user.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-12 h-12 text-[#0891b2]" />
                )}
              </div>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-0 right-0 w-8 h-8 bg-[#0891b2] rounded-full flex items-center justify-center shadow-lg hover:bg-[#06b6d4] transition-colors"
              >
                <Camera className="w-4 h-4 text-white" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/jpg,image/png"
                onChange={handleImageChange}
                className="hidden"
              />
            </div>
            <h2 className="text-white mb-1">{user.name}</h2>
            <p className="text-white/90 text-sm">{user.email}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-lg mx-auto px-6 -mt-8">
        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-gray-800">Data Diri</h3>
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 text-[#0891b2] hover:text-[#06b6d4] text-sm"
              >
                <Edit2 className="w-4 h-4" />
                Edit
              </button>
            )}
          </div>

          <div className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-gray-600 text-sm mb-1">
                Nama Lengkap
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={editedProfile.name}
                  onChange={(e) =>
                    setEditedProfile({ ...editedProfile, name: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0891b2] focus:border-transparent text-sm"
                />
              ) : (
                <p className="text-gray-800">{user.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-600 text-sm mb-1">Email</label>
              {isEditing ? (
                <input
                  type="email"
                  value={editedProfile.email}
                  onChange={(e) =>
                    setEditedProfile({ ...editedProfile, email: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0891b2] focus:border-transparent text-sm"
                />
              ) : (
                <p className="text-gray-800">{user.email}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-gray-600 text-sm mb-1">
                No. Telepon
              </label>
              {isEditing ? (
                <input
                  type="tel"
                  value={editedProfile.phone}
                  onChange={(e) =>
                    setEditedProfile({ ...editedProfile, phone: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0891b2] focus:border-transparent text-sm"
                />
              ) : (
                <p className="text-gray-800">{user.phone}</p>
              )}
            </div>

            {/* Age and Gender */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-600 text-sm mb-1">Umur</label>
                {isEditing ? (
                  <input
                    type="date"
                    value={editedProfile.birthDate}
                    onChange={(e) =>
                      setEditedProfile({ ...editedProfile, birthDate: e.target.value })
                    }
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0891b2] focus:border-transparent text-sm"
                  />
                ) : (
                  <p className="text-gray-800">
                    {calculateAge(user.birthDate) !== null
                      ? `${calculateAge(user.birthDate)} tahun`
                      : "-"}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-gray-600 text-sm mb-1">
                  Jenis Kelamin
                </label>
                {isEditing ? (
                  <select
                    value={editedProfile.gender}
                    onChange={(e) =>
                      setEditedProfile({
                        ...editedProfile,
                        gender: e.target.value as "Laki-laki" | "Perempuan",
                      })
                    }
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0891b2] focus:border-transparent text-sm"
                  >
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                ) : (
                  <p className="text-gray-800">{user.gender}</p>
                )}
              </div>
            </div>

            {/* Medical History */}
            <div>
              <label className="block text-gray-600 text-sm mb-1">
                Riwayat Penyakit
              </label>
              {isEditing ? (
                <textarea
                  value={editedProfile.medicalHistory.join("\n")}
                  onChange={(e) => handleMedicalHistoryChange(e.target.value)}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0891b2] focus:border-transparent text-sm resize-none"
                  rows={2}
                  placeholder="Masukkan riwayat penyakit (pisahkan dengan enter)"
                />
              ) : (
                <p className="text-gray-800">
                  {user.medicalHistory.length > 0
                    ? user.medicalHistory.join(", ")
                    : "Tidak ada riwayat penyakit"}
                </p>
              )}
            </div>
          </div>

          {/* Edit Actions */}
          {isEditing && (
            <div className="flex gap-3 mt-5 pt-5 border-t border-gray-100">
              <button
                onClick={handleSave}
                className="flex-1 bg-gradient-to-r from-[#0891b2] to-[#10b981] text-white py-3 rounded-xl hover:shadow-lg transition-all"
              >
                Simpan
              </button>
              <button
                onClick={handleCancel}
                className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl hover:bg-gray-200 transition-all"
              >
                Batal
              </button>
            </div>
          )}
        </div>

        {/* Stats Card */}
        <div className="bg-white rounded-2xl shadow-lg p-5 mb-5">
          <h3 className="text-gray-800 mb-4">Statistik</h3>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 bg-gradient-to-br from-[#e0f2fe] to-[#d1fae5] rounded-xl">
              <div className="text-2xl text-[#0891b2] mb-1">{userScreenings.length}</div>
              <div className="text-xs text-gray-600">Skrining</div>
            </div>
            <div className="text-center p-3 bg-gradient-to-br from-[#e0f2fe] to-[#d1fae5] rounded-xl">
              <div className="text-2xl text-[#10b981] mb-1">{userNotes}</div>
              <div className="text-xs text-gray-600">Catatan</div>
            </div>
            <div className="text-center p-3 bg-gradient-to-br from-[#e0f2fe] to-[#d1fae5] rounded-xl">
              <div className="text-2xl text-[#06b6d4] mb-1">{activeMonths}</div>
              <div className="text-xs text-gray-600">Bulan</div>
            </div>
          </div>
        </div>

        {/* Additional Options */}
        <div className="bg-white rounded-2xl shadow-lg p-5 mb-5">
          <h3 className="text-gray-800 mb-3">Lainnya</h3>
          <div className="space-y-2">
            <button
              onClick={() => navigate("/change-password")}
              className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-gray-600" />
                <span className="text-gray-800 text-sm">Ubah Password</span>
              </div>
              <ChevronLeft className="w-5 h-5 text-gray-400 rotate-180" />
            </button>

            <button
              onClick={() => navigate("/privacy")}
              className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-gray-600" />
                <span className="text-gray-800 text-sm">Privasi & Keamanan</span>
              </div>
              <ChevronLeft className="w-5 h-5 text-gray-400 rotate-180" />
            </button>

            <button
              onClick={() => navigate("/feedback")}
              className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <div className="flex items-center gap-3">
                <MessageSquare className="w-5 h-5 text-gray-600" />
                <span className="text-gray-800 text-sm">Feedback & Saran</span>
              </div>
              <ChevronLeft className="w-5 h-5 text-gray-400 rotate-180" />
            </button>

            <button
              onClick={() => navigate("/about")}
              className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <div className="flex items-center gap-3">
                <Heart className="w-5 h-5 text-gray-600" />
                <span className="text-gray-800 text-sm">Tentang Aplikasi</span>
              </div>
              <ChevronLeft className="w-5 h-5 text-gray-400 rotate-180" />
            </button>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={() => navigate("/logout")}
          className="w-full bg-red-500 text-white py-4 rounded-xl hover:bg-red-600 transition-colors flex items-center justify-center gap-2 shadow-lg"
        >
          <LogOut className="w-5 h-5" />
          Keluar
        </button>
      </div>
    </div>
  );
}
