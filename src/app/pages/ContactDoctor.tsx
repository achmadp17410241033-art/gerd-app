import { useNavigate } from "react-router";
import { ChevronLeft, MapPin, Phone, Clock, Stethoscope, Building2 } from "lucide-react";

interface HealthFacility {
  id: number;
  name: string;
  type: "Rumah Sakit" | "Puskesmas" | "Klinik";
  address: string;
  phone: string;
  distance: string;
  openHours: string;
  hasGastro: boolean;
}

const healthFacilities: HealthFacility[] = [
  {
    id: 1,
    name: "RS Umum Dr. Soetomo",
    type: "Rumah Sakit",
    address: "Jl. Mayjen Prof. Dr. Moestopo No.6-8, Surabaya",
    phone: "(031) 5501111",
    distance: "2.3 km",
    openHours: "24 Jam",
    hasGastro: true,
  },
  {
    id: 2,
    name: "RS Siloam Surabaya",
    type: "Rumah Sakit",
    address: "Jl. Raya Gubeng No.70, Surabaya",
    phone: "(031) 5038888",
    distance: "3.5 km",
    openHours: "24 Jam",
    hasGastro: true,
  },
  {
    id: 3,
    name: "Puskesmas Wonokromo",
    type: "Puskesmas",
    address: "Jl. Wonokromo No.26, Surabaya",
    phone: "(031) 5678910",
    distance: "1.2 km",
    openHours: "08:00 - 20:00",
    hasGastro: false,
  },
  {
    id: 4,
    name: "Klinik Gastro Medika",
    type: "Klinik",
    address: "Jl. Darmo No.135, Surabaya",
    phone: "(031) 7345678",
    distance: "1.8 km",
    openHours: "09:00 - 21:00",
    hasGastro: true,
  },
  {
    id: 5,
    name: "RS Mitra Keluarga Kenjeran",
    type: "Rumah Sakit",
    address: "Jl. Kenjeran No.506, Surabaya",
    phone: "(031) 3875888",
    distance: "4.2 km",
    openHours: "24 Jam",
    hasGastro: true,
  },
  {
    id: 6,
    name: "Puskesmas Jagir",
    type: "Puskesmas",
    address: "Jl. Jagir Wonokromo No.354, Surabaya",
    phone: "(031) 8437890",
    distance: "0.8 km",
    openHours: "07:00 - 14:00",
    hasGastro: false,
  },
];

export function ContactDoctor() {
  const navigate = useNavigate();

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Rumah Sakit":
        return "bg-blue-100 text-blue-700";
      case "Puskesmas":
        return "bg-green-100 text-green-700";
      case "Klinik":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  const handleGetDirections = (address: string) => {
    const encodedAddress = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, "_blank");
  };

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
          <h1 className="text-white mb-2">Hubungi Dokter</h1>
          <p className="text-white/90 text-sm">
            Fasyankes terdekat untuk konsultasi GERD
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-lg mx-auto px-6 mt-6">
        {/* Info Card */}
        <div className="bg-gradient-to-r from-[#e0f2fe] to-[#d1fae5] rounded-2xl p-5 mb-6 border border-[#0891b2]/20">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
              <Stethoscope className="w-5 h-5 text-[#0891b2]" />
            </div>
            <div>
              <h3 className="text-gray-800 mb-1 text-sm">Konsultasi Segera</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Jika Anda mengalami gejala GERD berat atau risiko tinggi, segera hubungi
                fasilitas kesehatan terdekat untuk diagnosis dan penanganan yang tepat.
              </p>
            </div>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <button className="px-4 py-2 bg-gradient-to-r from-[#0891b2] to-[#10b981] text-white rounded-xl text-sm whitespace-nowrap shadow-md">
            Semua
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 rounded-xl text-sm whitespace-nowrap border border-gray-200 hover:border-[#0891b2]">
            Rumah Sakit
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 rounded-xl text-sm whitespace-nowrap border border-gray-200 hover:border-[#0891b2]">
            Puskesmas
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 rounded-xl text-sm whitespace-nowrap border border-gray-200 hover:border-[#0891b2]">
            Klinik
          </button>
        </div>

        {/* Health Facilities List */}
        <div className="space-y-4">
          {healthFacilities.map((facility) => (
            <div
              key={facility.id}
              className="bg-white rounded-2xl shadow-lg p-5 hover:shadow-xl transition-shadow"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="text-gray-800 mb-2">{facility.name}</h3>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`px-3 py-1 rounded-full text-xs ${getTypeColor(facility.type)}`}>
                      {facility.type}
                    </span>
                    {facility.hasGastro && (
                      <span className="px-3 py-1 rounded-full text-xs bg-emerald-100 text-emerald-700">
                        Spesialis Gastro
                      </span>
                    )}
                    <span className="text-xs text-gray-500">📍 {facility.distance}</span>
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-2 mb-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-600 leading-relaxed">{facility.address}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <p className="text-sm text-gray-600">{facility.phone}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <p className="text-sm text-gray-600">{facility.openHours}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleCall(facility.phone)}
                  className="flex-1 bg-gradient-to-r from-[#0891b2] to-[#10b981] text-white py-2.5 rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <Phone className="w-4 h-4" />
                  Hubungi
                </button>
                <button
                  onClick={() => handleGetDirections(facility.address)}
                  className="flex-1 bg-white border-2 border-[#0891b2] text-[#0891b2] py-2.5 rounded-xl hover:bg-[#e0f2fe] transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <MapPin className="w-4 h-4" />
                  Petunjuk Arah
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Emergency Contact */}
        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-5 mt-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <Phone className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-red-900 mb-1 text-sm">Darurat</h3>
              <p className="text-sm text-red-700 mb-3">
                Untuk kondisi darurat, segera hubungi ambulans
              </p>
              <button
                onClick={() => handleCall("118")}
                className="w-full bg-red-500 text-white py-3 rounded-xl hover:bg-red-600 transition-colors text-sm"
              >
                Hubungi Ambulans 118
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
