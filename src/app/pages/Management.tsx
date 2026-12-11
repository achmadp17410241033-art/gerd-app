import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  ChevronLeft,
  Apple,
  Bell,
  BookOpen,
  Plus,
  Trash2,
  Wheat,
  Banana,
  Salad,
  Fish,
  Drumstick,
  CookingPot,
  Flame,
  Citrus,
  Beef,
  Candy,
  Coffee,
  Leaf,
  CircleCheckBig,
  TriangleAlert,
  Clock,
  Utensils,
} from "lucide-react";
import * as Tabs from "@radix-ui/react-tabs";
import * as Switch from "@radix-ui/react-switch";
import { useAuth } from "../context/AuthContext";
import { formatIndonesianDate, getLocalDateKey } from "../utils/date";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Progress } from "../components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Switch as FormSwitch } from "../components/ui/switch";
import { Textarea } from "../components/ui/textarea";

interface Medicine {
  id: number;
  name: string;
  time: string;
  frequency: string;
  active: boolean;
}

export function Management() {
  const navigate = useNavigate();
  const { addMeal, meals, user } = useAuth();
  
  // Check if there's a tab to navigate to from Dashboard
  const initialTab = localStorage.getItem("managementTab") || "diet";
  const [activeTab, setActiveTab] = useState(initialTab);
  
  // Clear the localStorage after reading
  useEffect(() => {
    if (localStorage.getItem("managementTab")) {
      localStorage.removeItem("managementTab");
    }
  }, []);
  
  const medicineStorageKey = user ? `medicines:${user.id}` : null;
  const [medicines, setMedicines] = useState<Medicine[]>(() => {
    if (!medicineStorageKey) return [];
    const storedMedicines = localStorage.getItem(medicineStorageKey);
    return storedMedicines ? JSON.parse(storedMedicines) : [];
  });
  const [showAddMedicine, setShowAddMedicine] = useState(false);
  const [newMedicine, setNewMedicine] = useState({
    name: "",
    time: "",
    frequency: "",
  });
  const [showAddMeal, setShowAddMeal] = useState(false);
  const [foodGuideTab, setFoodGuideTab] = useState<"safe" | "avoid">("safe");
  const [newMeal, setNewMeal] = useState({
    foodName: "",
    category: "breakfast" as "breakfast" | "lunch" | "dinner" | "snack",
    isGERDFriendly: true,
    notes: "",
  });

  const saveMedicines = (updatedMedicines: Medicine[]) => {
    setMedicines(updatedMedicines);
    if (medicineStorageKey) {
      localStorage.setItem(medicineStorageKey, JSON.stringify(updatedMedicines));
    }
  };

  const safeFoods = [
    { name: "Oatmeal", desc: "Kaya serat dan mudah dicerna", icon: Wheat },
    { name: "Pisang", desc: "Rendah asam dan tinggi kalium", icon: Banana },
    { name: "Sayuran hijau", desc: "Bayam, brokoli, dan kale", icon: Salad },
    { name: "Ikan", desc: "Pilih olahan kukus atau panggang", icon: Fish },
    { name: "Ayam tanpa kulit", desc: "Direbus atau dipanggang", icon: Drumstick },
    { name: "Kentang", desc: "Hindari cara masak digoreng", icon: CookingPot },
  ];

  const avoidFoods = [
    { name: "Makanan pedas", desc: "Cabai, lada, dan saus pedas", icon: Flame },
    { name: "Tomat & jeruk", desc: "Memiliki tingkat keasaman tinggi", icon: Citrus },
    { name: "Makanan berlemak", desc: "Gorengan dan makanan cepat saji", icon: Beef },
    { name: "Cokelat", desc: "Dapat memicu relaksasi sfingter", icon: Candy },
    { name: "Kopi & alkohol", desc: "Berpotensi meningkatkan asam lambung", icon: Coffee },
    { name: "Mint", desc: "Dapat memperburuk refluks", icon: Leaf },
  ];

  const today = getLocalDateKey();
  const todayMeals = user
    ? meals
        .filter((meal) => meal.userId === user.id && meal.date === today)
        .sort((a, b) => a.time.localeCompare(b.time))
    : [];
  const friendlyMeals = todayMeals.filter((meal) => meal.isGERDFriendly).length;
  const friendlyPercentage = todayMeals.length
    ? Math.round((friendlyMeals / todayMeals.length) * 100)
    : 0;
  const mealCategoryLabels = {
    breakfast: "Sarapan",
    lunch: "Makan siang",
    dinner: "Makan malam",
    snack: "Camilan",
  };

  const articles = [
    {
      id: 1,
      title: "Apa itu GERD?",
      desc: "Pelajari tentang penyakit refluks asam lambung dan gejalanya",
      image: "📚",
      link: "https://www.halodoc.com/kesehatan/gerd",
    },
    {
      id: 2,
      title: "Faktor Risiko GERD",
      desc: "Kenali faktor-faktor yang meningkatkan risiko GERD",
      image: "⚠️",
      link: "https://www.halodoc.com/artikel/ini-penyebab-gerd-dan-cara-mengatasinya",
    },
    {
      id: 3,
      title: "Cara Mencegah GERD",
      desc: "Tips dan panduan untuk mencegah GERD di kehidupan sehari-hari",
      image: "💡",
      link: "https://www.halodoc.com/artikel/5-cara-alami-mencegah-gerd-kambuh",
    },
    {
      id: 4,
      title: "Pola Hidup Sehat",
      desc: "Gaya hidup yang dapat membantu mengurangi gejala GERD",
      image: "🏃",
      link: "https://www.halodoc.com/artikel/gerd-kambuh-ini-5-cara-mengatasinya",
    },
  ];

  const handleAddMedicine = () => {
    if (newMedicine.name && newMedicine.time && newMedicine.frequency) {
      saveMedicines([
        ...medicines,
        {
          id: Date.now(),
          ...newMedicine,
          active: true,
        },
      ]);
      setNewMedicine({ name: "", time: "", frequency: "" });
      setShowAddMedicine(false);
    }
  };

  const handleDeleteMedicine = (id: number) => {
    saveMedicines(medicines.filter((med) => med.id !== id));
  };

  const toggleMedicine = (id: number) => {
    saveMedicines(
      medicines.map((med) =>
        med.id === id ? { ...med, active: !med.active } : med
      )
    );
  };

  const handleAddMeal = () => {
    const foodName = newMeal.foodName.trim();
    if (foodName && newMeal.category) {
      const now = new Date();
      const mealData = {
        ...newMeal,
        foodName,
        notes: newMeal.notes.trim(),
        date: getLocalDateKey(now),
        time: now.toTimeString().split(" ")[0].substring(0, 5),
      };
      addMeal(mealData);
      setNewMeal({ foodName: "", category: "breakfast", isGERDFriendly: true, notes: "" });
      setShowAddMeal(false);
    }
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
          <h1 className="text-white mb-2">Manajemen GERD</h1>
          <p className="text-white/90 text-sm">
            Kelola pola makan, obat, dan edukasi GERD
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-lg mx-auto px-6 mt-6">
        <Tabs.Root value={activeTab} onValueChange={setActiveTab}>
          {/* Tab List */}
          <Tabs.List className="flex gap-2 mb-6 bg-white rounded-2xl p-2 shadow-md">
            <Tabs.Trigger
              value="diet"
              className={`flex-1 py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 ${
                activeTab === "diet"
                  ? "bg-gradient-to-r from-[#0891b2] to-[#10b981] text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <Apple className="w-4 h-4" />
              <span className="text-sm">Pola Makan</span>
            </Tabs.Trigger>

            <Tabs.Trigger
              value="medicine"
              className={`flex-1 py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 ${
                activeTab === "medicine"
                  ? "bg-gradient-to-r from-[#0891b2] to-[#10b981] text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <Bell className="w-4 h-4" />
              <span className="text-sm">Obat</span>
            </Tabs.Trigger>

            <Tabs.Trigger
              value="education"
              className={`flex-1 py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 ${
                activeTab === "education"
                  ? "bg-gradient-to-r from-[#0891b2] to-[#10b981] text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span className="text-sm">Edukasi</span>
            </Tabs.Trigger>
          </Tabs.List>

          {/* Diet Tab Content */}
          <Tabs.Content value="diet" className="space-y-5">
            <Card className="overflow-hidden border-0 bg-gradient-to-br from-primary via-primary to-secondary text-primary-foreground shadow-xl">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-primary-foreground/80 text-xs font-medium uppercase tracking-wider">
                      Ringkasan hari ini
                    </p>
                    <CardTitle className="mt-1 text-xl">Pola makan terkendali</CardTitle>
                    <p className="mt-1 text-sm text-primary-foreground/80">
                      {formatIndonesianDate(today)}
                    </p>
                  </div>
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-primary-foreground/15 backdrop-blur-sm">
                    <Utensils className="size-6" />
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-primary-foreground/10 p-3 backdrop-blur-sm">
                    <p className="text-2xl font-semibold">{todayMeals.length}</p>
                    <p className="text-xs text-primary-foreground/75">Makanan dicatat</p>
                  </div>
                  <div className="rounded-2xl bg-primary-foreground/10 p-3 backdrop-blur-sm">
                    <p className="text-2xl font-semibold">{friendlyPercentage}%</p>
                    <p className="text-xs text-primary-foreground/75">Ramah GERD</p>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span>Kualitas pilihan makanan</span>
                    <span>{friendlyMeals}/{todayMeals.length || 0} aman</span>
                  </div>
                  <Progress
                    value={friendlyPercentage}
                    className="bg-primary-foreground/20 [&_[data-slot=progress-indicator]]:bg-primary-foreground"
                  />
                </div>

                <Button
                  variant="secondary"
                  className="mt-5 w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                  onClick={() => setShowAddMeal(true)}
                >
                  <Plus />
                  Catat makanan
                </Button>
              </CardContent>
            </Card>

            <Card className="gap-0 overflow-hidden border-border/60 shadow-md">
              <CardHeader className="flex-row items-center justify-between gap-3 p-5">
                <div>
                  <CardTitle>Makan hari ini</CardTitle>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Pantau pilihan makanan sepanjang hari
                  </p>
                </div>
                <div className="flex size-10 items-center justify-center rounded-xl bg-accent text-primary">
                  <Clock className="size-5" />
                </div>
              </CardHeader>
              <CardContent className="px-5 pb-5">
                {todayMeals.length ? (
                  <div className="space-y-3">
                    {todayMeals.map((meal) => (
                      <div
                        key={meal.id}
                        className="flex items-center gap-3 rounded-2xl border border-border/60 bg-muted/40 p-3"
                      >
                        <div
                          className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${
                            meal.isGERDFriendly
                              ? "bg-secondary/15 text-secondary"
                              : "bg-destructive/10 text-destructive"
                          }`}
                        >
                          {meal.isGERDFriendly ? (
                            <CircleCheckBig className="size-5" />
                          ) : (
                            <TriangleAlert className="size-5" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-card-foreground">
                            {meal.foodName}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {mealCategoryLabels[meal.category]} · {meal.time}
                          </p>
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                            meal.isGERDFriendly
                              ? "bg-secondary/15 text-secondary"
                              : "bg-destructive/10 text-destructive"
                          }`}
                        >
                          {meal.isGERDFriendly ? "Aman" : "Batasi"}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-border bg-muted/30 px-5 py-8 text-center">
                    <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-accent text-primary">
                      <Utensils className="size-6" />
                    </div>
                    <p className="mt-3 text-sm font-medium text-card-foreground">
                      Belum ada makanan dicatat
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Mulai catat untuk melihat pola makan harian Anda.
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-4"
                      onClick={() => setShowAddMeal(true)}
                    >
                      <Plus />
                      Tambah catatan
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="gap-0 border-border/60 shadow-md">
              <CardHeader className="p-5 pb-4">
                <CardTitle>Panduan pilihan makanan</CardTitle>
                <p className="mt-1 text-xs text-muted-foreground">
                  Referensi praktis untuk membantu mengurangi pemicu GERD
                </p>
                <div className="mt-4 grid grid-cols-2 rounded-xl bg-muted p-1">
                  <Button
                    variant={foodGuideTab === "safe" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setFoodGuideTab("safe")}
                    className="rounded-lg"
                  >
                    <CircleCheckBig />
                    Pilihan aman
                  </Button>
                  <Button
                    variant={foodGuideTab === "avoid" ? "destructive" : "ghost"}
                    size="sm"
                    onClick={() => setFoodGuideTab("avoid")}
                    className="rounded-lg"
                  >
                    <TriangleAlert />
                    Perlu dibatasi
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-3 px-5 pb-5">
                {(foodGuideTab === "safe" ? safeFoods : avoidFoods).map((food) => {
                  const FoodIcon = food.icon;
                  return (
                    <div
                      key={food.name}
                      className="rounded-2xl border border-border/60 bg-card p-3 shadow-sm transition-shadow hover:shadow-md"
                    >
                      <div
                        className={`flex size-9 items-center justify-center rounded-xl ${
                          foodGuideTab === "safe"
                            ? "bg-secondary/15 text-secondary"
                            : "bg-destructive/10 text-destructive"
                        }`}
                      >
                        <FoodIcon className="size-5" />
                      </div>
                      <p className="mt-3 text-sm font-medium text-card-foreground">
                        {food.name}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {food.desc}
                      </p>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            <Dialog open={showAddMeal} onOpenChange={setShowAddMeal}>
              <DialogContent className="max-w-md rounded-3xl">
                <DialogHeader>
                  <DialogTitle>Catat makanan</DialogTitle>
                  <DialogDescription>
                    Tambahkan makanan untuk memantau pola dan pemicu GERD.
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="food-name">Nama makanan</Label>
                    <Input
                      id="food-name"
                      value={newMeal.foodName}
                      onChange={(event) =>
                        setNewMeal({ ...newMeal, foodName: event.target.value })
                      }
                      placeholder="Contoh: Oatmeal dan pisang"
                      autoFocus
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Kategori waktu makan</Label>
                    <Select
                      value={newMeal.category}
                      onValueChange={(value) =>
                        setNewMeal({
                          ...newMeal,
                          category: value as "breakfast" | "lunch" | "dinner" | "snack",
                        })
                      }
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Pilih kategori" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="breakfast">Sarapan</SelectItem>
                        <SelectItem value="lunch">Makan siang</SelectItem>
                        <SelectItem value="dinner">Makan malam</SelectItem>
                        <SelectItem value="snack">Camilan</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl border border-border bg-muted/40 p-4">
                    <div>
                      <Label htmlFor="gerd-friendly">Ramah untuk GERD</Label>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Tandai jika makanan tidak termasuk pemicu Anda.
                      </p>
                    </div>
                    <FormSwitch
                      id="gerd-friendly"
                      checked={newMeal.isGERDFriendly}
                      onCheckedChange={(checked) =>
                        setNewMeal({ ...newMeal, isGERDFriendly: checked })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="meal-notes">Catatan</Label>
                    <Textarea
                      id="meal-notes"
                      value={newMeal.notes}
                      onChange={(event) =>
                        setNewMeal({ ...newMeal, notes: event.target.value })
                      }
                      placeholder="Porsi, cara masak, atau reaksi setelah makan (opsional)"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setShowAddMeal(false);
                        setNewMeal({
                          foodName: "",
                          category: "breakfast",
                          isGERDFriendly: true,
                          notes: "",
                        });
                      }}
                    >
                      Batal
                    </Button>
                    <Button
                      onClick={handleAddMeal}
                      disabled={!newMeal.foodName.trim()}
                    >
                      Simpan catatan
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </Tabs.Content>

          {/* Medicine Tab Content */}
          <Tabs.Content value="medicine" className="space-y-5">
            {/* Medicine List */}
            <div className="bg-white rounded-2xl shadow-lg p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-800">Jadwal Obat</h3>
                <button
                  onClick={() => setShowAddMedicine(true)}
                  className="flex items-center gap-1 text-[#0891b2] hover:text-[#06b6d4] text-sm"
                >
                  <Plus className="w-4 h-4" />
                  Tambah
                </button>
              </div>

              {medicines.length === 0 ? (
                <div className="text-center py-8">
                  <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500 text-sm">Belum ada jadwal obat</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {medicines.map((med) => (
                    <div
                      key={med.id}
                      className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl"
                    >
                      <div className="flex-1">
                        <h4 className="text-gray-800 text-sm mb-1">{med.name}</h4>
                        <p className="text-xs text-gray-600">
                          {med.time} • {med.frequency}
                        </p>
                      </div>
                      <Switch.Root
                        checked={med.active}
                        onCheckedChange={() => toggleMedicine(med.id)}
                        className={`w-11 h-6 rounded-full transition-colors ${
                          med.active ? "bg-[#10b981]" : "bg-gray-300"
                        }`}
                      >
                        <Switch.Thumb className="block w-5 h-5 bg-white rounded-full transition-transform data-[state=checked]:translate-x-5 translate-x-0.5" />
                      </Switch.Root>
                      <button
                        onClick={() => handleDeleteMedicine(med.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Add Medicine Form */}
            {showAddMedicine && (
              <div className="bg-white rounded-2xl shadow-lg p-5">
                <h3 className="text-gray-800 mb-4">Tambah Pengingat Obat</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-gray-700 mb-2 text-sm">
                      Nama Obat
                    </label>
                    <input
                      type="text"
                      value={newMedicine.name}
                      onChange={(e) =>
                        setNewMedicine({ ...newMedicine, name: e.target.value })
                      }
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0891b2] focus:border-transparent text-sm"
                      placeholder="Contoh: Omeprazole"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2 text-sm">
                      Jam Minum
                    </label>
                    <input
                      type="time"
                      value={newMedicine.time}
                      onChange={(e) =>
                        setNewMedicine({ ...newMedicine, time: e.target.value })
                      }
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0891b2] focus:border-transparent text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2 text-sm">
                      Frekuensi
                    </label>
                    <select
                      value={newMedicine.frequency}
                      onChange={(e) =>
                        setNewMedicine({
                          ...newMedicine,
                          frequency: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0891b2] focus:border-transparent text-sm"
                    >
                      <option value="">Pilih frekuensi</option>
                      <option value="Setiap hari">Setiap hari</option>
                      <option value="2x sehari">2x sehari</option>
                      <option value="3x sehari">3x sehari</option>
                      <option value="Jika perlu">Jika perlu</option>
                    </select>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleAddMedicine}
                      className="flex-1 bg-gradient-to-r from-[#0891b2] to-[#10b981] text-white py-3 rounded-xl hover:shadow-lg transition-all"
                    >
                      Simpan
                    </button>
                    <button
                      onClick={() => {
                        setShowAddMedicine(false);
                        setNewMedicine({ name: "", time: "", frequency: "" });
                      }}
                      className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl hover:bg-gray-200 transition-all"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              </div>
            )}
          </Tabs.Content>

          {/* Education Tab Content */}
          <Tabs.Content value="education" className="space-y-4">
            {articles.map((article) => (
              <div
                key={article.id}
                className="bg-white rounded-2xl shadow-lg p-5 hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() => window.open(article.link, "_blank")}
              >
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#e0f2fe] to-[#d1fae5] rounded-xl flex items-center justify-center flex-shrink-0 text-3xl">
                    {article.image}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-gray-800 mb-2">{article.title}</h4>
                    <p className="text-sm text-gray-600 mb-3 leading-relaxed">
                      {article.desc}
                    </p>
                    <span className="text-sm text-[#0891b2] hover:text-[#06b6d4]">
                      Baca Selengkapnya →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </Tabs.Content>
        </Tabs.Root>
      </div>
    </div>
  );
}
