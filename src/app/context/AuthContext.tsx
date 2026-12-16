import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import type { User as SupabaseAuthUser } from "@supabase/supabase-js";
import { getLocalDateKey } from "../utils/date";
import { supabase, isSupabaseConfigured } from "../../lib/supabase";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  gender: "Laki-laki" | "Perempuan";
  birthDate: string;
  medicalHistory: string[];
  profileImage?: string;
}

export interface MealEntry {
  id: string;
  userId: string;
  date: string;
  time: string;
  foodName: string;
  category: "breakfast" | "lunch" | "dinner" | "snack";
  isGERDFriendly: boolean;
  notes?: string;
}

export interface SymptomEntry {
  id: string;
  userId: string;
  date: string;
  symptoms: string[];
  severity: number; // 1-10
  notes?: string;
}

export interface ScreeningResult {
  id: string;
  userId: string;
  date: string;
  score: number;
  answers: number[];
  risk: "Rendah" | "Sedang" | "Tinggi";
}

export interface AuthActionResult {
  success: boolean;
  error?: string;
  requiresEmailConfirmation?: boolean;
}

interface ProfileRow {
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  gender: "Laki-laki" | "Perempuan" | null;
  birth_date: string | null;
  medical_history: string[] | null;
  profile_image: string | null;
}

interface ScreeningRow {
  id: string;
  user_id: string;
  screening_date: string;
  score: number;
  answers: number[];
  risk: "Rendah" | "Sedang" | "Tinggi";
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isInitialized: boolean;
  login: (email: string, password: string, rememberMe?: boolean) => Promise<AuthActionResult>;
  loginWithGoogle: () => Promise<AuthActionResult>;
  loginWithJKN: (nik: string, name: string) => boolean;
  register: (userData: Omit<User, "id"> & { password: string }) => Promise<AuthActionResult>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  updatePassword: (oldPassword: string, newPassword: string) => Promise<AuthActionResult>;
  savedCredentials: { email: string; password: string } | null;
  // Meal tracking
  meals: MealEntry[];
  addMeal: (meal: Omit<MealEntry, "id" | "userId">) => void;
  getMealsForDate: (date: string) => MealEntry[];
  // Symptoms tracking
  symptoms: SymptomEntry[];
  addSymptom: (symptom: Omit<SymptomEntry, "id" | "userId">) => void;
  getTodaySymptom: () => SymptomEntry | null;
  // Screening results
  screeningResults: ScreeningResult[];
  addScreeningResult: (result: Omit<ScreeningResult, "id" | "userId">) => Promise<AuthActionResult>;
  getLatestScreening: () => ScreeningResult | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mapProfileRowToUser = (row: ProfileRow, authUser: SupabaseAuthUser): User => {
  const metadata = authUser.user_metadata ?? {};
  return {
    id: row.id,
    name: row.name || metadata.full_name || metadata.name || authUser.email?.split("@")[0] || "Pengguna",
    email: row.email || authUser.email || "",
    phone: row.phone || "",
    gender: row.gender === "Perempuan" ? "Perempuan" : "Laki-laki",
    birthDate: row.birth_date || "",
    medicalHistory: Array.isArray(row.medical_history) ? row.medical_history : [],
    profileImage: row.profile_image || metadata.avatar_url || metadata.picture || undefined,
  };
};

const mapScreeningRow = (row: ScreeningRow): ScreeningResult => ({
  id: row.id,
  userId: row.user_id,
  date: row.screening_date,
  score: row.score,
  answers: Array.isArray(row.answers) ? row.answers.map(Number) : [],
  risk: row.risk,
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [meals, setMeals] = useState<MealEntry[]>([]);
  const [symptoms, setSymptoms] = useState<SymptomEntry[]>([]);
  const [screeningResults, setScreeningResults] = useState<ScreeningResult[]>([]);
  const [savedCredentials, setSavedCredentials] = useState<{ email: string; password: string } | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  const loadSupabaseUserData = useCallback(async (authUser: SupabaseAuthUser) => {
    if (!supabase) return;

    const { data: existingProfile } = await supabase
      .from("profiles")
      .select("id, name, email, phone, gender, birth_date, medical_history, profile_image")
      .eq("id", authUser.id)
      .maybeSingle();

    let profileRow = existingProfile as ProfileRow | null;

    if (!profileRow) {
      const metadata = authUser.user_metadata ?? {};
      const defaultProfile: ProfileRow = {
        id: authUser.id,
        name: metadata.full_name || metadata.name || authUser.email?.split("@")[0] || "Pengguna",
        email: authUser.email || "",
        phone: metadata.phone || "",
        gender: metadata.gender === "Perempuan" ? "Perempuan" : "Laki-laki",
        birth_date: metadata.birth_date || null,
        medical_history: Array.isArray(metadata.medical_history) ? metadata.medical_history : [],
        profile_image: metadata.avatar_url || metadata.picture || null,
      };

      const { data: insertedProfile } = await supabase
        .from("profiles")
        .upsert(defaultProfile, { onConflict: "id" })
        .select("id, name, email, phone, gender, birth_date, medical_history, profile_image")
        .maybeSingle();

      profileRow = (insertedProfile as ProfileRow | null) ?? defaultProfile;
    }

    setUser(mapProfileRowToUser(profileRow, authUser));

    const { data: screeningRows } = await supabase
      .from("screenings")
      .select("id, user_id, screening_date, score, answers, risk")
      .eq("user_id", authUser.id)
      .order("screening_date", { ascending: true })
      .order("created_at", { ascending: true });

    if (screeningRows) {
      setScreeningResults((screeningRows as ScreeningRow[]).map(mapScreeningRow));
    }
  }, []);

  // Load local data and subscribe to Supabase Auth session
  useEffect(() => {
    const storedMeals = localStorage.getItem("meals");
    if (storedMeals) {
      setMeals(JSON.parse(storedMeals));
    }

    const storedSymptoms = localStorage.getItem("symptoms");
    if (storedSymptoms) {
      setSymptoms(JSON.parse(storedSymptoms));
    }

    const storedCreds = localStorage.getItem("rememberedCredentials");
    if (storedCreds) {
      setSavedCredentials(JSON.parse(storedCreds));
    }

    if (!supabase) {
      const storedUser = localStorage.getItem("currentUser");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      const storedScreenings = localStorage.getItem("screeningResults");
      if (storedScreenings) {
        setScreeningResults(JSON.parse(storedScreenings));
      }
      setIsInitialized(true);
      return;
    }

    let isMounted = true;

    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!isMounted) return;
      if (session?.user) {
        await loadSupabaseUserData(session.user);
      } else {
        const storedUser = localStorage.getItem("currentUser");
        if (storedUser) {
          const parsed: User = JSON.parse(storedUser);
          if (parsed.id.startsWith("jkn-")) {
            setUser(parsed);
            const storedScreenings = localStorage.getItem("screeningResults");
            if (storedScreenings) {
              setScreeningResults(JSON.parse(storedScreenings));
            }
          }
        }
      }
      if (isMounted) setIsInitialized(true);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (!isMounted) return;
      if (session?.user) {
        await loadSupabaseUserData(session.user);
      } else {
        setUser((prev) => (prev?.id.startsWith("jkn-") ? prev : null));
        setScreeningResults((prev) => (prev.some((item) => item.userId.startsWith("jkn-")) ? prev : []));
      }
    });

    return () => {
      isMounted = false;
      authListener.subscription.unsubscribe();
    };
  }, [loadSupabaseUserData]);

  const login = async (
    email: string,
    password: string,
    rememberMe?: boolean
  ): Promise<AuthActionResult> => {
    if (!isSupabaseConfigured || !supabase) {
      return {
        success: false,
        error: "Konfigurasi Supabase belum diisi (VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY).",
      };
    }

    const identifier = email.trim();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: identifier,
      password,
    });

    if (error || !data.user) {
      const msg = error?.message || "Email atau password salah";
      if (msg.toLowerCase().includes("email not confirmed")) {
        return {
          success: false,
          error: "Email belum dikonfirmasi. Silakan cek kotak masuk email Anda.",
        };
      }
      return { success: false, error: "Email atau password salah" };
    }

    await loadSupabaseUserData(data.user);

    if (rememberMe) {
      const creds = { email: identifier, password };
      setSavedCredentials(creds);
      localStorage.setItem("rememberedCredentials", JSON.stringify(creds));
    } else {
      setSavedCredentials(null);
      localStorage.removeItem("rememberedCredentials");
    }

    return { success: true };
  };

  const loginWithGoogle = async (): Promise<AuthActionResult> => {
    if (!isSupabaseConfigured || !supabase) {
      return {
        success: false,
        error: "Konfigurasi Supabase belum diisi (VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY).",
      };
    }

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/`,
      },
    });

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true };
  };

  const loginWithJKN = (nik: string, name: string): boolean => {
    if (!nik || nik.length < 16) return false;

    const jknEmail = `jkn-${nik}@bpjs.id`;
    const usersData = localStorage.getItem("users");
    const users: Array<User & { password: string }> = usersData ? JSON.parse(usersData) : [];

    let jknUser = users.find((u) => u.email === jknEmail);
    if (!jknUser) {
      jknUser = {
        id: "jkn-" + nik,
        name: name || "Peserta JKN",
        email: jknEmail,
        phone: "",
        gender: "Laki-laki",
        birthDate: "",
        medicalHistory: [],
        password: "jkn-auth",
      };
      users.push(jknUser);
      localStorage.setItem("users", JSON.stringify(users));
    }

    const { password: _, ...userWithoutPassword } = jknUser;
    setUser(userWithoutPassword);
    localStorage.setItem("currentUser", JSON.stringify(userWithoutPassword));
    return true;
  };

  const register = async (
    userData: Omit<User, "id"> & { password: string }
  ): Promise<AuthActionResult> => {
    if (!isSupabaseConfigured || !supabase) {
      return {
        success: false,
        error: "Konfigurasi Supabase belum diisi (VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY).",
      };
    }

    const normalizedEmail = userData.email.trim().toLowerCase();
    const normalizedPhone = userData.phone.trim();

    const { data, error } = await supabase.auth.signUp({
      email: normalizedEmail,
      password: userData.password,
      options: {
        data: {
          name: userData.name,
          phone: normalizedPhone,
          gender: userData.gender,
          birth_date: userData.birthDate || null,
          medical_history: userData.medicalHistory,
        },
      },
    });

    if (error) {
      if (error.message.toLowerCase().includes("already registered")) {
        return { success: false, error: "Email sudah terdaftar" };
      }
      return { success: false, error: error.message };
    }

    if (data.user && data.session) {
      const { error: profileError } = await supabase.from("profiles").upsert(
        {
          id: data.user.id,
          name: userData.name,
          email: normalizedEmail,
          phone: normalizedPhone,
          gender: userData.gender,
          birth_date: userData.birthDate || null,
          medical_history: userData.medicalHistory,
        },
        { onConflict: "id" }
      );

      if (profileError) {
        return {
          success: false,
          error: `Akun dibuat, tetapi gagal menyimpan profil: ${profileError.message}`,
        };
      }
    }

    const credentials = {
      email: normalizedEmail,
      password: userData.password,
    };
    setSavedCredentials(credentials);
    localStorage.setItem("rememberedCredentials", JSON.stringify(credentials));

    return {
      success: true,
      requiresEmailConfirmation: !data.session,
    };
  };

  const logout = useCallback(async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setScreeningResults([]);
    localStorage.removeItem("currentUser");
  }, []);

  const updateProfile = async (updates: Partial<User>) => {
    if (!user) return;

    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);

    if (user.id.startsWith("jkn-") || !supabase) {
      localStorage.setItem("currentUser", JSON.stringify(updatedUser));
      return;
    }

    await supabase
      .from("profiles")
      .update({
        name: updatedUser.name,
        email: updatedUser.email,
        phone: updatedUser.phone || null,
        gender: updatedUser.gender,
        birth_date: updatedUser.birthDate || null,
        medical_history: updatedUser.medicalHistory,
        profile_image: updatedUser.profileImage || null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id);
  };

  const updatePassword = async (
    oldPassword: string,
    newPassword: string
  ): Promise<AuthActionResult> => {
    if (!user) {
      return { success: false, error: "User tidak ditemukan" };
    }
    if (!isSupabaseConfigured || !supabase) {
      return { success: false, error: "Konfigurasi Supabase belum diisi" };
    }

    const { error: verifyError } = await supabase.auth.signInWithPassword({
      email: user.email,
      password: oldPassword,
    });

    if (verifyError) {
      return { success: false, error: "Password lama tidak sesuai" };
    }

    const { error: updateError } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (updateError) {
      return { success: false, error: updateError.message };
    }

    if (savedCredentials && savedCredentials.email === user.email) {
      const updatedCredentials = { ...savedCredentials, password: newPassword };
      setSavedCredentials(updatedCredentials);
      localStorage.setItem("rememberedCredentials", JSON.stringify(updatedCredentials));
    }

    return { success: true };
  };

  // Meal tracking functions (localStorage)
  const addMeal = (meal: Omit<MealEntry, "id" | "userId">) => {
    if (!user) return;

    const newMeal = {
      ...meal,
      id: Date.now().toString(),
      userId: user.id,
    };

    setMeals((currentMeals) => {
      const updatedMeals = [...currentMeals, newMeal];
      localStorage.setItem("meals", JSON.stringify(updatedMeals));
      return updatedMeals;
    });
  };

  const getMealsForDate = (date: string): MealEntry[] => {
    if (!user) return [];
    return meals.filter((meal) => meal.userId === user.id && meal.date === date);
  };

  // Symptoms tracking functions (localStorage)
  const addSymptom = (symptom: Omit<SymptomEntry, "id" | "userId">) => {
    if (!user) return;

    const newSymptom = {
      ...symptom,
      id: Date.now().toString(),
      userId: user.id,
    };

    setSymptoms((currentSymptoms) => {
      const updatedSymptoms = [...currentSymptoms, newSymptom];
      localStorage.setItem("symptoms", JSON.stringify(updatedSymptoms));
      return updatedSymptoms;
    });
  };

  const getTodaySymptom = (): SymptomEntry | null => {
    if (!user) return null;
    const today = getLocalDateKey();
    return symptoms.find((s) => s.userId === user.id && s.date === today) || null;
  };

  // Screening functions (Supabase + local fallback for JKN)
  const addScreeningResult = async (
    result: Omit<ScreeningResult, "id" | "userId">
  ): Promise<AuthActionResult> => {
    if (!user) {
      return { success: false, error: "Silakan login terlebih dahulu" };
    }

    if (user.id.startsWith("jkn-") || !supabase) {
      const newResult: ScreeningResult = {
        ...result,
        id: Date.now().toString(),
        userId: user.id,
      };
      setScreeningResults((currentResults) => {
        const updatedResults = [...currentResults, newResult];
        localStorage.setItem("screeningResults", JSON.stringify(updatedResults));
        return updatedResults;
      });
      return { success: true };
    }

    const { data, error } = await supabase
      .from("screenings")
      .insert({
        user_id: user.id,
        screening_date: result.date,
        score: result.score,
        answers: result.answers,
        risk: result.risk,
      })
      .select("id, user_id, screening_date, score, answers, risk")
      .single();

    if (error || !data) {
      return {
        success: false,
        error: error?.message || "Gagal menyimpan hasil skrining ke database",
      };
    }

    const mapped = mapScreeningRow(data as ScreeningRow);
    setScreeningResults((currentResults) => [...currentResults, mapped]);
    return { success: true };
  };

  const getLatestScreening = (): ScreeningResult | null => {
    if (!user) return null;
    const userResults = screeningResults.filter((result) => result.userId === user.id);
    if (userResults.length === 0) return null;
    return userResults[userResults.length - 1];
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isInitialized,
        login,
        loginWithGoogle,
        loginWithJKN,
        register,
        savedCredentials,
        logout,
        updateProfile,
        updatePassword,
        meals,
        addMeal,
        getMealsForDate,
        symptoms,
        addSymptom,
        getTodaySymptom,
        screeningResults,
        addScreeningResult,
        getLatestScreening,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
