import { useState, useEffect } from "react";
import { useSearchParams } from "react-router";
import { Utensils, Bell, BookOpen, Plus, Trash2, CheckCircle, XCircle } from "lucide-react";
import BottomNav from "../BottomNav";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";

export default function Management() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get("tab") || "diet");
  const [medications, setMedications] = useState([
    { id: 1, name: "Omeprazole", time: "08:00", frequency: "Setiap hari", enabled: true },
    { id: 2, name: "Antasida", time: "20:00", frequency: "Setelah makan", enabled: true },
  ]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newMedication, setNewMedication] = useState({ name: "", time: "", frequency: "" });

  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab) setActiveTab(tab);
  }, [searchParams]);

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    setSearchParams({ tab: value });
  };

  const safeFoods = [
    { name: "Oatmeal", description: "Kaya serat, mudah dicerna", category: "Sarapan" },
    { name: "Pisang", description: "Rendah asam, melindungi lambung", category: "Buah" },
    { name: "Ayam Rebus", description: "Protein rendah lemak", category: "Protein" },
    { name: "Brokoli", description: "Sayuran hijau anti-inflamasi", category: "Sayuran" },
    { name: "Nasi Putih", description: "Karbohidrat sederhana", category: "Karbohidrat" },
    { name: "Ubi Jalar", description: "Rendah asam, tinggi serat", category: "Karbohidrat" },
  ];

  const avoidFoods = [
    { name: "Kopi", description: "Meningkatkan produksi asam lambung", category: "Minuman" },
    { name: "Cokelat", description: "Mengendurkan sfingter esofagus", category: "Snack" },
    { name: "Tomat", description: "Tinggi asam", category: "Sayuran" },
    { name: "Makanan Pedas", description: "Iritasi lambung", category: "Bumbu" },
    { name: "Gorengan", description: "Tinggi lemak, sulit dicerna", category: "Makanan" },
    { name: "Minuman Bersoda", description: "Gas dan asam tinggi", category: "Minuman" },
  ];

  const educationArticles = [
    {
      id: 1,
      title: "Apa itu GERD?",
      description: "Gastroesophageal Reflux Disease adalah kondisi di mana asam lambung naik ke kerongkongan.",
      icon: "📖",
    },
    {
      id: 2,
      title: "Faktor Risiko GERD",
      description: "Kenali faktor-faktor yang meningkatkan risiko Anda mengalami GERD.",
      icon: "⚠️",
    },
    {
      id: 3,
      title: "Cara Mencegah GERD",
      description: "Tips praktis untuk mencegah dan mengurangi gejala GERD dalam kehidupan sehari-hari.",
      icon: "✅",
    },
    {
      id: 4,
      title: "Pola Makan untuk GERD",
      description: "Panduan lengkap mengatur pola makan yang aman untuk penderita GERD.",
      icon: "🍽️",
    },
    {
      id: 5,
      title: "Olahraga dan GERD",
      description: "Jenis olahraga yang aman dan yang harus dihindari oleh penderita GERD.",
      icon: "🏃",
    },
    {
      id: 6,
      title: "Mengelola Stres",
      description: "Hubungan antara stres dan GERD serta cara mengelolanya.",
      icon: "🧘",
    },
  ];

  const handleAddMedication = () => {
    if (newMedication.name && newMedication.time && newMedication.frequency) {
      setMedications([
        ...medications,
        {
          id: Date.now(),
          ...newMedication,
          enabled: true,
        },
      ]);
      setNewMedication({ name: "", time: "", frequency: "" });
      setIsDialogOpen(false);
    }
  };

  const handleDeleteMedication = (id: number) => {
    setMedications(medications.filter((med) => med.id !== id));
  };

  const toggleMedication = (id: number) => {
    setMedications(
      medications.map((med) =>
        med.id === id ? { ...med, enabled: !med.enabled } : med
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-emerald-600 text-white px-6 py-6 shadow-lg">
        <h1 className="text-2xl mb-1">Manajemen GERD</h1>
        <p className="text-sm opacity-90">Kelola pola makan, obat, dan edukasi</p>
      </div>

      <div className="px-4 py-6">
        <Tabs value={activeTab} onValueChange={handleTabChange}>
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="diet" className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white">
              <Utensils className="mr-2" size={16} />
              Pola Makan
            </TabsTrigger>
            <TabsTrigger value="medication" className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white">
              <Bell className="mr-2" size={16} />
              Obat
            </TabsTrigger>
            <TabsTrigger value="education" className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white">
              <BookOpen className="mr-2" size={16} />
              Edukasi
            </TabsTrigger>
          </TabsList>

          {/* Diet Tab */}
          <TabsContent value="diet" className="space-y-6">
            {/* Safe Foods */}
            <div>
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center mr-3">
                  <CheckCircle className="text-emerald-600" size={24} />
                </div>
                <h2 className="text-lg text-gray-800">Makanan Aman untuk GERD</h2>
              </div>
              <div className="grid gap-3">
                {safeFoods.map((food, index) => (
                  <Card key={index} className="shadow border-0">
                    <CardContent className="p-4">
                      <div className="flex items-start">
                        <div className="bg-emerald-50 w-12 h-12 rounded-lg flex items-center justify-center mr-3">
                          <Utensils className="text-emerald-600" size={24} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-base text-gray-800 mb-1">{food.name}</h3>
                          <p className="text-sm text-gray-600 mb-1">{food.description}</p>
                          <span className="text-xs text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
                            {food.category}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Avoid Foods */}
            <div>
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center mr-3">
                  <XCircle className="text-red-600" size={24} />
                </div>
                <h2 className="text-lg text-gray-800">Makanan yang Harus Dihindari</h2>
              </div>
              <div className="grid gap-3">
                {avoidFoods.map((food, index) => (
                  <Card key={index} className="shadow border-0">
                    <CardContent className="p-4">
                      <div className="flex items-start">
                        <div className="bg-red-50 w-12 h-12 rounded-lg flex items-center justify-center mr-3">
                          <XCircle className="text-red-600" size={24} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-base text-gray-800 mb-1">{food.name}</h3>
                          <p className="text-sm text-gray-600 mb-1">{food.description}</p>
                          <span className="text-xs text-red-600 bg-red-50 px-2 py-1 rounded">
                            {food.category}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Medication Tab */}
          <TabsContent value="medication" className="space-y-4">
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="w-full bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-700 hover:to-emerald-700 text-white py-6">
                  <Plus className="mr-2" size={20} />
                  Tambah Pengingat Obat
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Tambah Pengingat Obat</DialogTitle>
                  <DialogDescription>
                    Atur jadwal minum obat Anda
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="medName">Nama Obat</Label>
                    <Input
                      id="medName"
                      value={newMedication.name}
                      onChange={(e) => setNewMedication({ ...newMedication, name: e.target.value })}
                      placeholder="Contoh: Omeprazole"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="medTime">Jam Minum</Label>
                    <Input
                      id="medTime"
                      type="time"
                      value={newMedication.time}
                      onChange={(e) => setNewMedication({ ...newMedication, time: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="medFreq">Frekuensi</Label>
                    <Input
                      id="medFreq"
                      value={newMedication.frequency}
                      onChange={(e) => setNewMedication({ ...newMedication, frequency: e.target.value })}
                      placeholder="Contoh: Setiap hari"
                    />
                  </div>
                  <Button
                    onClick={handleAddMedication}
                    className="w-full bg-cyan-600 hover:bg-cyan-700"
                  >
                    Simpan
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            {medications.length === 0 ? (
              <Card className="shadow border-0">
                <CardContent className="p-8 text-center">
                  <Bell className="mx-auto text-gray-400 mb-3" size={48} />
                  <p className="text-gray-600">Belum ada pengingat obat</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {medications.map((med) => (
                  <Card key={med.id} className="shadow border-0">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-start flex-1">
                          <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-3 ${
                            med.enabled ? "bg-cyan-100" : "bg-gray-100"
                          }`}>
                            <Bell className={med.enabled ? "text-cyan-600" : "text-gray-400"} size={24} />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-base text-gray-800 mb-1">{med.name}</h3>
                            <p className="text-sm text-gray-600 mb-1">🕐 {med.time}</p>
                            <p className="text-xs text-gray-500">{med.frequency}</p>
                          </div>
                        </div>
                        <div className="flex flex-col items-end space-y-2">
                          <Switch
                            checked={med.enabled}
                            onCheckedChange={() => toggleMedication(med.id)}
                          />
                          <button
                            onClick={() => handleDeleteMedication(med.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Education Tab */}
          <TabsContent value="education" className="space-y-3">
            {educationArticles.map((article) => (
              <Card key={article.id} className="shadow border-0 hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-start">
                    <div className="text-4xl mr-4">{article.icon}</div>
                    <div className="flex-1">
                      <h3 className="text-base text-gray-800 mb-1">{article.title}</h3>
                      <p className="text-sm text-gray-600">{article.description}</p>
                    </div>
                    <div className="text-cyan-600">→</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>

      <BottomNav userType="patient" />
    </div>
  );
}
