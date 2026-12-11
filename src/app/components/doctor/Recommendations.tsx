import { useState } from "react";
import { FileText, Send } from "lucide-react";
import BottomNav from "../BottomNav";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

export default function Recommendations() {
  const [selectedPatient, setSelectedPatient] = useState("");
  const [medicalNotes, setMedicalNotes] = useState("");
  const [dietAdvice, setDietAdvice] = useState("");
  const [medicationAdvice, setMedicationAdvice] = useState("");

  const patients = [
    { id: 1, name: "Budi Santoso", risk: "Sedang" },
    { id: 2, name: "Siti Nurhaliza", risk: "Tinggi" },
    { id: 3, name: "Ahmad Hidayat", risk: "Rendah" },
    { id: 4, name: "Dewi Lestari", risk: "Tinggi" },
    { id: 5, name: "Rudi Hartono", risk: "Sedang" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submit
    alert("Rekomendasi berhasil disimpan!");
    // Reset form
    setSelectedPatient("");
    setMedicalNotes("");
    setDietAdvice("");
    setMedicationAdvice("");
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-emerald-600 text-white px-6 py-6 shadow-lg">
        <h1 className="text-2xl mb-1">Rekomendasi & Catatan</h1>
        <p className="text-sm opacity-90">Buat rekomendasi untuk pasien</p>
      </div>

      <div className="px-4 py-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Patient Selection */}
          <Card className="shadow-lg border-0">
            <CardHeader>
              <CardTitle className="text-lg">Pilih Pasien</CardTitle>
              <CardDescription>
                Pilih pasien untuk memberikan rekomendasi
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Select value={selectedPatient} onValueChange={setSelectedPatient}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Pilih pasien..." />
                </SelectTrigger>
                <SelectContent>
                  {patients.map((patient) => (
                    <SelectItem key={patient.id} value={patient.id.toString()}>
                      {patient.name} - Risiko {patient.risk}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Medical Notes */}
          <Card className="shadow-lg border-0">
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <FileText className="mr-2 text-cyan-600" size={24} />
                Catatan Dokter
              </CardTitle>
              <CardDescription>
                Catatan medis dan diagnosis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Tulis catatan medis, diagnosis, dan observasi klinis..."
                value={medicalNotes}
                onChange={(e) => setMedicalNotes(e.target.value)}
                rows={5}
                className="border-gray-300 focus:border-cyan-500"
              />
            </CardContent>
          </Card>

          {/* Diet Advice */}
          <Card className="shadow-lg border-0">
            <CardHeader>
              <CardTitle className="text-lg">Saran Pola Makan</CardTitle>
              <CardDescription>
                Rekomendasi diet dan makanan
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Tulis saran pola makan dan pantangan makanan..."
                value={dietAdvice}
                onChange={(e) => setDietAdvice(e.target.value)}
                rows={4}
                className="border-gray-300 focus:border-cyan-500"
              />
              <div className="mt-4 p-3 bg-emerald-50 rounded-lg">
                <p className="text-sm text-emerald-800 mb-2">💡 Saran Umum:</p>
                <ul className="text-xs text-emerald-700 space-y-1 ml-4 list-disc">
                  <li>Hindari makanan pedas, asam, dan berlemak tinggi</li>
                  <li>Makan dalam porsi kecil tapi sering</li>
                  <li>Hindari berbaring 2-3 jam setelah makan</li>
                  <li>Kurangi konsumsi kopi, cokelat, dan minuman bersoda</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Medication Advice */}
          <Card className="shadow-lg border-0">
            <CardHeader>
              <CardTitle className="text-lg">Saran Obat</CardTitle>
              <CardDescription>
                Rekomendasi pengobatan dan terapi
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Tulis saran obat, dosis, dan jadwal pengobatan..."
                value={medicationAdvice}
                onChange={(e) => setMedicationAdvice(e.target.value)}
                rows={4}
                className="border-gray-300 focus:border-cyan-500"
              />
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800 mb-2">💊 Obat Umum untuk GERD:</p>
                <ul className="text-xs text-blue-700 space-y-1 ml-4 list-disc">
                  <li>Proton Pump Inhibitors (PPI): Omeprazole, Lansoprazole</li>
                  <li>H2 Receptor Antagonists: Ranitidine, Famotidine</li>
                  <li>Antasida: untuk meredakan gejala sementara</li>
                  <li>Prokinetik: untuk meningkatkan motilitas esofagus</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={!selectedPatient}
            className="w-full bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-700 hover:to-emerald-700 text-white py-6 disabled:opacity-50"
          >
            <Send className="mr-2" size={20} />
            Simpan Rekomendasi
          </Button>
        </form>
      </div>

      <BottomNav userType="doctor" />
    </div>
  );
}
