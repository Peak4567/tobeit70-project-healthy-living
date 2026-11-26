"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import confetti from "canvas-confetti";
import {
  User,
  TreatmentCategory,
  TreatmentRecord,
  SymptomReport,
  Reservation,
  ChatMessage,
  Dentist,
  Clinic,
} from "@/lib/types";
import {
  MOCK_USERS,
  INITIAL_TREATMENT_RECORDS,
  INITIAL_SYMPTOMS,
  INITIAL_RESERVATIONS,
  INITIAL_MESSAGES,
  MOCK_DENTISTS,
  MOCK_CLINICS,
} from "@/lib/mockData";

interface CheckUpState {
  lastCheckUpDate: string;
  nextCheckUpDate: string;
  daysRemaining: number;
}

interface AppContextType {
  currentUser: User | null;
  allUsers: User[];
  activeCategory: TreatmentCategory;
  selectedTooth: number | null;
  treatmentRecords: TreatmentRecord[];
  symptomReports: SymptomReport[];
  reservations: Reservation[];
  chatMessages: ChatMessage[];
  dentists: Dentist[];
  clinics: Clinic[];
  checkUpState: CheckUpState;
  isConsultingCallOpen: boolean;
  activeDentistId: string;
  setActiveCategory: (cat: TreatmentCategory) => void;
  setSelectedTooth: (id: number | null) => void;
  login: (roleOrEmail: string, password?: string) => boolean;
  register: (userData: {
    name: string;
    email: string;
    password?: string;
    role: "user" | "doctor" | "admin";
    phone: string;
    specialty?: string;
    licenseNumber?: string;
  }) => void;
  logout: () => void;
  addSymptomReport: (data: {
    toothNumber: number;
    toothName: string;
    symptoms: string[];
    painScale: number;
    note: string;
  }) => void;
  addTreatmentRecord: (record: Omit<TreatmentRecord, "id">) => void;
  updateRecordStatus: (id: string, status: "Done" | "Pending") => void;
  markCheckUpDone: () => void;
  addReservation: (reservation: Omit<Reservation, "id">) => string;
  sendChatMessage: (text: string, attachPassport?: boolean) => void;
  setIsConsultingCallOpen: (open: boolean) => void;
  setActiveDentistId: (id: string) => void;
  deleteSymptomReport: (id: string) => void;
  deleteTreatmentRecord: (id: string) => void;
  deleteUser: (id: string) => void;
  resetAllData: () => void;
  addNewDoctor: (data: {
    name: string;
    email: string;
    phone: string;
    licenseNumber: string;
    specialty: string;
    clinic?: string;
  }) => void;
  getToothStatus: (toothNumber: number) => {
    hasTreatment: boolean;
    hasRecommendation: boolean;
    recordsCount: number;
    symptomsCount: number;
    latestRecord?: TreatmentRecord;
    latestSymptom?: SymptomReport;
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  USER: "promptfun_user",
  ALL_USERS: "promptfun_all_users",
  RECORDS: "promptfun_records",
  SYMPTOMS: "promptfun_symptoms",
  RESERVATIONS: "promptfun_reservations",
  MESSAGES: "promptfun_messages",
  CHECKUP: "promptfun_checkup",
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(MOCK_USERS.user);
  const [allUsers, setAllUsers] = useState<User[]>(Object.values(MOCK_USERS));
  const [activeCategory, setActiveCategory] = useState<TreatmentCategory>("medical");
  const [selectedTooth, setSelectedTooth] = useState<number | null>(18);
  const [treatmentRecords, setTreatmentRecords] = useState<TreatmentRecord[]>(INITIAL_TREATMENT_RECORDS);
  const [symptomReports, setSymptomReports] = useState<SymptomReport[]>(INITIAL_SYMPTOMS);
  const [reservations, setReservations] = useState<Reservation[]>(INITIAL_RESERVATIONS);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [dentists] = useState<Dentist[]>(MOCK_DENTISTS);
  const [clinics] = useState<Clinic[]>(MOCK_CLINICS);
  const [isConsultingCallOpen, setIsConsultingCallOpen] = useState(false);
  const [activeDentistId, setActiveDentistId] = useState("den-01");

  const [checkUpState, setCheckUpState] = useState<CheckUpState>({
    lastCheckUpDate: "28 พ.ค. 2024",
    nextCheckUpDate: "28 พ.ย. 2024",
    daysRemaining: 14,
  });

  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem(STORAGE_KEYS.USER);
      if (savedUser) setCurrentUser(JSON.parse(savedUser));

      const savedAllUsers = localStorage.getItem(STORAGE_KEYS.ALL_USERS);
      if (savedAllUsers) setAllUsers(JSON.parse(savedAllUsers));

      const savedRecords = localStorage.getItem(STORAGE_KEYS.RECORDS);
      if (savedRecords) setTreatmentRecords(JSON.parse(savedRecords));

      const savedSymptoms = localStorage.getItem(STORAGE_KEYS.SYMPTOMS);
      if (savedSymptoms) setSymptomReports(JSON.parse(savedSymptoms));

      const savedReservations = localStorage.getItem(STORAGE_KEYS.RESERVATIONS);
      if (savedReservations) setReservations(JSON.parse(savedReservations));

      const savedMessages = localStorage.getItem(STORAGE_KEYS.MESSAGES);
      if (savedMessages) setChatMessages(JSON.parse(savedMessages));

      const savedCheckup = localStorage.getItem(STORAGE_KEYS.CHECKUP);
      if (savedCheckup) setCheckUpState(JSON.parse(savedCheckup));
    } catch {
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    try {
      if (currentUser) {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(STORAGE_KEYS.USER);
      }
      localStorage.setItem(STORAGE_KEYS.ALL_USERS, JSON.stringify(allUsers));
      localStorage.setItem(STORAGE_KEYS.RECORDS, JSON.stringify(treatmentRecords));
      localStorage.setItem(STORAGE_KEYS.SYMPTOMS, JSON.stringify(symptomReports));
      localStorage.setItem(STORAGE_KEYS.RESERVATIONS, JSON.stringify(reservations));
      localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(chatMessages));
      localStorage.setItem(STORAGE_KEYS.CHECKUP, JSON.stringify(checkUpState));
    } catch {
    }
  }, [isLoaded, currentUser, allUsers, treatmentRecords, symptomReports, reservations, chatMessages, checkUpState]);

  const login = (roleOrEmail: string, password?: string): boolean => {
    if (roleOrEmail === "user" || roleOrEmail === "patient") {
      setCurrentUser(MOCK_USERS.user);
      return true;
    }
    if (roleOrEmail === "doctor" || roleOrEmail === "dentist") {
      setCurrentUser(MOCK_USERS.doctor);
      return true;
    }
    if (roleOrEmail === "admin") {
      setCurrentUser(MOCK_USERS.admin);
      return true;
    }

    const found = allUsers.find(
      (u) =>
        u.email.toLowerCase() === roleOrEmail.toLowerCase() &&
        (!password || u.password === password)
    );

    if (found) {
      setCurrentUser(found);
      return true;
    }
    return false;
  };

  const register = (userData: {
    name: string;
    email: string;
    password?: string;
    role: "user" | "doctor" | "admin";
    phone: string;
    specialty?: string;
    licenseNumber?: string;
  }) => {
    const idPrefix = userData.role === "admin" ? "ADM" : userData.role === "doctor" ? "DOC" : "USR";
    const newId = `${idPrefix}-${Math.floor(100 + Math.random() * 900)}`;

    const newUser: User = {
      id: newId,
      name: userData.name,
      email: userData.email,
      password: userData.password || "password123",
      role: userData.role,
      avatar:
        userData.role === "doctor"
          ? "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80"
          : userData.role === "admin"
          ? "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
          : "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
      phone: userData.phone,
      socialSecurityBenefitRemaining: 900,
      specialty: userData.specialty,
      licenseNumber: userData.licenseNumber,
    };

    setAllUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
      });
    } catch {
    }
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const addSymptomReport = (data: {
    toothNumber: number;
    toothName: string;
    symptoms: string[];
    painScale: number;
    note: string;
  }) => {
    const now = new Date();
    const formattedDate = `${now.getDate()} ${now.toLocaleString("en-US", { month: "short" })}`;

    const newReport: SymptomReport = {
      id: `SYM-${Date.now().toString().slice(-5)}`,
      toothNumber: data.toothNumber,
      toothName: data.toothName,
      symptoms: data.symptoms,
      painScale: data.painScale,
      note: data.note,
      createdAt: formattedDate,
      status: "Reported",
    };

    setSymptomReports((prev) => [newReport, ...prev]);
  };

  const addTreatmentRecord = (record: Omit<TreatmentRecord, "id">) => {
    const newRecord: TreatmentRecord = {
      ...record,
      id: `REC-${Date.now().toString().slice(-5)}`,
    };
    setTreatmentRecords((prev) => [newRecord, ...prev]);

    try {
      confetti({
        particleCount: 70,
        spread: 50,
        origin: { y: 0.6 },
        colors: ["#4B6BFB", "#10B981"],
      });
    } catch {
    }
  };

  const updateRecordStatus = (id: string, status: "Done" | "Pending") => {
    setTreatmentRecords((prev) =>
      prev.map((rec) => (rec.id === id ? { ...rec, status } : rec))
    );
  };

  const deleteSymptomReport = (id: string) => {
    setSymptomReports((prev) => prev.filter((s) => s.id !== id));
  };

  const deleteTreatmentRecord = (id: string) => {
    setTreatmentRecords((prev) => prev.filter((r) => r.id !== id));
  };

  const deleteUser = (id: string) => {
    setAllUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const resetAllData = () => {
    setCurrentUser(MOCK_USERS.user);
    setAllUsers([MOCK_USERS.user, MOCK_USERS.doctor, MOCK_USERS.admin]);
    setTreatmentRecords(INITIAL_TREATMENT_RECORDS);
    setSymptomReports(INITIAL_SYMPTOMS);
    setReservations(INITIAL_RESERVATIONS);
    setChatMessages(INITIAL_MESSAGES);
    setCheckUpState({
      lastCheckUpDate: "28 พ.ค. 2024",
      nextCheckUpDate: "28 พ.ย. 2024",
      daysRemaining: 14,
    });
    try {
      localStorage.clear();
    } catch {
    }
  };

  const addNewDoctor = (data: {
    name: string;
    email: string;
    phone: string;
    licenseNumber: string;
    specialty: string;
    clinic?: string;
  }) => {
    const newDoc: User = {
      id: `DOC-${Math.floor(100 + Math.random() * 900)}`,
      name: data.name,
      email: data.email,
      password: "password123",
      role: "doctor",
      avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80",
      phone: data.phone,
      socialSecurityBenefitRemaining: 900,
      specialty: data.specialty,
      licenseNumber: data.licenseNumber,
      clinic: data.clinic || "PromptFun Dental Center",
    };
    setAllUsers((prev) => [...prev, newDoc]);
  };

  const markCheckUpDone = () => {
    const today = new Date();
    const future = new Date(today);
    future.setMonth(future.getMonth() + 6);

    const formatTh = (d: Date) =>
      d.toLocaleDateString("th-TH", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });

    setCheckUpState({
      lastCheckUpDate: formatTh(today),
      nextCheckUpDate: formatTh(future),
      daysRemaining: 180,
    });

    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#4B6BFB", "#10B981", "#F59E0B", "#93B4FD"],
      });
    } catch {
    }
  };

  const addReservation = (reservationData: Omit<Reservation, "id">): string => {
    const newId = `RSV${Math.floor(10000 + Math.random() * 90000)}`;
    const newReservation: Reservation = {
      ...reservationData,
      id: newId,
    };
    setReservations((prev) => [newReservation, ...prev]);

    try {
      confetti({
        particleCount: 60,
        spread: 50,
        origin: { y: 0.6 },
        colors: ["#4B6BFB", "#10B981"],
      });
    } catch {
    }

    return newId;
  };

  const sendChatMessage = (text: string, attachPassport = false) => {
    const now = new Date();
    const timeString = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

    const painfulTeethNumbers = Array.from(
      new Set(symptomReports.map((s) => s.toothNumber))
    );

    const allReportedSymptoms = Array.from(
      new Set(symptomReports.flatMap((s) => s.symptoms))
    );

    const patientMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: "patient",
      text,
      timestamp: timeString,
      attachedSummary: attachPassport
        ? {
            teeth: painfulTeethNumbers,
            symptoms: allReportedSymptoms,
            allergies: currentUser?.allergies || [],
          }
        : undefined,
    };

    setChatMessages((prev) => [...prev, patientMsg]);

    setTimeout(() => {
      const activeDentist = dentists.find((d) => d.id === activeDentistId) || dentists[0];
      const dentistReplies = [
        `ขอบคุณสำหรับข้อมูลเพิ่มเติมครับคุณ${currentUser?.name?.split(" ")[0] || "คนไข้"} หมอได้ตรวจบันทึกประวัติฟันที่แนบมาแล้ว แนะนำให้นัดเข้ามารับการตรวจช่องปากเพิ่มเติมครับ`,
        `รับทราบครับสำหรับอาการที่แจ้งเข้ามา สำหรับกรณีนี้หมอตรวจดูข้อมูลประวัติฟันของคุณแล้ว แนะนำให้หลีกเลี่ยงการบดเคี้ยวอาหารแข็ง และสามารถกดจองคิวตรวจกับคลินิกผ่านระบบได้เลยครับ`,
      ];
      const randomReply = dentistReplies[Math.floor(Math.random() * dentistReplies.length)];

      const dentistMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: "dentist",
        text: randomReply,
        timestamp: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      };

      setChatMessages((prev) => [...prev, dentistMsg]);
    }, 1500);
  };

  const getToothStatus = (toothNumber: number) => {
    const records = treatmentRecords.filter(
      (r) => r.toothNumber === toothNumber && r.category === activeCategory
    );
    const symptoms = symptomReports.filter((s) => s.toothNumber === toothNumber);

    const hasTreatment = records.length > 0;
    const hasRecommendation =
      symptoms.length > 0 || records.some((r) => r.status === "Pending");

    return {
      hasTreatment,
      hasRecommendation,
      recordsCount: records.length,
      symptomsCount: symptoms.length,
      latestRecord: records[0],
      latestSymptom: symptoms[0],
    };
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        allUsers,
        activeCategory,
        selectedTooth,
        treatmentRecords,
        symptomReports,
        reservations,
        chatMessages,
        dentists,
        clinics,
        checkUpState,
        isConsultingCallOpen,
        activeDentistId,
        setActiveCategory,
        setSelectedTooth,
        login,
        register,
        logout,
        addSymptomReport,
        addTreatmentRecord,
        updateRecordStatus,
        markCheckUpDone,
        addReservation,
        sendChatMessage,
        setIsConsultingCallOpen,
        setActiveDentistId,
        getToothStatus,
        deleteSymptomReport,
        deleteTreatmentRecord,
        deleteUser,
        resetAllData,
        addNewDoctor,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
