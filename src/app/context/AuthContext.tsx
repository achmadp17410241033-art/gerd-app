import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { getLocalDateKey } from "../utils/date";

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

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isInitialized: boolean;
  login: (email: string, password: string, rememberMe?: boolean) => boolean;
  loginWithGoogle: () => boolean;
  loginWithJKN: (nik: string, name: string) => boolean;
  register: (userData: Omit<User, "id"> & { password: string }) => boolean;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
  updatePassword: (oldPassword: string, newPassword: string) => boolean;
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
  addScreeningResult: (result: Omit<ScreeningResult, "id" | "userId">) => void;
  getLatestScreening: () => ScreeningResult | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [meals, setMeals] = useState<MealEntry[]>([]);
  const [symptoms, setSymptoms] = useState<SymptomEntry[]>([]);
  const [screeningResults, setScreeningResults] = useState<ScreeningResult[]>([]);
  const [savedCredentials, setSavedCredentials] = useState<{ email: string; password: string } | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    const storedMeals = localStorage.getItem("meals");
    if (storedMeals) {
      setMeals(JSON.parse(storedMeals));
    }

    const storedSymptoms = localStorage.getItem("symptoms");
    if (storedSymptoms) {
      setSymptoms(JSON.parse(storedSymptoms));
    }

    const storedScreenings = localStorage.getItem("screeningResults");
    if (storedScreenings) {
      setScreeningResults(JSON.parse(storedScreenings));
    }

    const storedCreds = localStorage.getItem("rememberedCredentials");
    if (storedCreds) {
      setSavedCredentials(JSON.parse(storedCreds));
    } else {
      const storedUsers = localStorage.getItem("users");
      if (storedUsers) {
        const users: Array<User & { password: string }> = JSON.parse(storedUsers);
        const lastRegisteredUser = [...users]
          .reverse()
          .find((storedAccount) => !["google-oauth", "jkn-auth"].includes(storedAccount.password));

        if (lastRegisteredUser) {
          setSavedCredentials({
            email: lastRegisteredUser.email,
            password: lastRegisteredUser.password,
          });
        }
      }
    }
    setIsInitialized(true);
  }, []);

  const login = (email: string, password: string, rememberMe?: boolean): boolean => {
    const usersData = localStorage.getItem("users");
    if (!usersData) return false;

    const identifier = email.trim();
    const users: Array<User & { password: string }> = JSON.parse(usersData);
    const foundUser = users.find(
      (u) =>
        (u.email.toLowerCase() === identifier.toLowerCase() || u.phone === identifier) &&
        u.password === password
    );

    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem("currentUser", JSON.stringify(userWithoutPassword));

      if (rememberMe) {
        const creds = { email: identifier, password };
        setSavedCredentials(creds);
        localStorage.setItem("rememberedCredentials", JSON.stringify(creds));
      } else {
        setSavedCredentials(null);
        localStorage.removeItem("rememberedCredentials");
      }
      return true;
    }
    return false;
  };

  const loginWithGoogle = (): boolean => {
    const googleEmail = "user.google@gmail.com";
    const usersData = localStorage.getItem("users");
    const users: Array<User & { password: string }> = usersData ? JSON.parse(usersData) : [];

    let googleUser = users.find((u) => u.email === googleEmail);
    if (!googleUser) {
      googleUser = {
        id: "google-" + Date.now().toString(),
        name: "Pengguna Google",
        email: googleEmail,
        phone: "",
        gender: "Laki-laki",
        birthDate: "",
        medicalHistory: [],
        password: "google-oauth",
      };
      users.push(googleUser);
      localStorage.setItem("users", JSON.stringify(users));
    }

    const { password: _, ...userWithoutPassword } = googleUser;
    setUser(userWithoutPassword);
    localStorage.setItem("currentUser", JSON.stringify(userWithoutPassword));
    return true;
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

  const register = (userData: Omit<User, "id"> & { password: string }): boolean => {
    // Check if user already exists
    const usersData = localStorage.getItem("users");
    const users: Array<User & { password: string }> = usersData
      ? JSON.parse(usersData)
      : [];

    const normalizedEmail = userData.email.trim().toLowerCase();
    const normalizedPhone = userData.phone.trim();
    if (
      users.some(
        (u) =>
          u.email.toLowerCase() === normalizedEmail ||
          (normalizedPhone && u.phone === normalizedPhone)
      )
    ) {
      return false; // User already exists
    }

    const newUser = {
      ...userData,
      email: normalizedEmail,
      phone: normalizedPhone,
      id: Date.now().toString(),
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    const credentials = {
      email: normalizedEmail,
      password: userData.password,
    };
    setSavedCredentials(credentials);
    localStorage.setItem("rememberedCredentials", JSON.stringify(credentials));
    return true;
  };

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("currentUser");
  }, []);

  const updateProfile = (updates: Partial<User>) => {
    if (!user) return;

    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));

    if (
      savedCredentials &&
      (savedCredentials.email === user.email || savedCredentials.email === user.phone)
    ) {
      const updatedCredentials = {
        ...savedCredentials,
        email:
          savedCredentials.email === user.phone
            ? updatedUser.phone
            : updatedUser.email,
      };
      setSavedCredentials(updatedCredentials);
      localStorage.setItem("rememberedCredentials", JSON.stringify(updatedCredentials));
    }

    // Update in users list
    const usersData = localStorage.getItem("users");
    if (usersData) {
      const users: Array<User & { password: string }> = JSON.parse(usersData);
      const userIndex = users.findIndex((u) => u.id === user.id);
      if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...updates };
        localStorage.setItem("users", JSON.stringify(users));
      }
    }
  };

  const updatePassword = (oldPassword: string, newPassword: string): boolean => {
    if (!user) return false;

    const usersData = localStorage.getItem("users");
    if (!usersData) return false;

    const users: Array<User & { password: string }> = JSON.parse(usersData);
    const userIndex = users.findIndex((u) => u.id === user.id);

    if (userIndex !== -1 && users[userIndex].password === oldPassword) {
      users[userIndex].password = newPassword;
      localStorage.setItem("users", JSON.stringify(users));
      if (
        savedCredentials &&
        (savedCredentials.email === user.email || savedCredentials.email === user.phone)
      ) {
        const updatedCredentials = { ...savedCredentials, password: newPassword };
        setSavedCredentials(updatedCredentials);
        localStorage.setItem("rememberedCredentials", JSON.stringify(updatedCredentials));
      }
      return true;
    }
    return false;
  };

  // Meal tracking functions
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

  // Symptoms tracking functions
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

  // Screening functions
  const addScreeningResult = (result: Omit<ScreeningResult, "id" | "userId">) => {
    if (!user) return;

    const newResult = {
      ...result,
      id: Date.now().toString(),
      userId: user.id,
    };

    setScreeningResults((currentResults) => {
      const updatedResults = [...currentResults, newResult];
      localStorage.setItem("screeningResults", JSON.stringify(updatedResults));
      return updatedResults;
    });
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
