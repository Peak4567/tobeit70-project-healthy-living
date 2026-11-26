"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTooth,
  faUser,
  faUserDoctor,
  faUserShield,
  faArrowRight,
  faShieldHeart,
  faCircleCheck,
  faKey,
  faEnvelope,
  faPhone,
  faIdCard,
} from "@fortawesome/free-solid-svg-icons";

export default function LoginPage() {
  const router = useRouter();
  const { login, register, currentUser } = useApp();

  const [activeTab, setActiveTab] = useState<"login" | "register">("login");

  const [loginEmail, setLoginEmail] = useState("patient@promptfun.app");
  const [loginPassword, setLoginPassword] = useState("password123");
  const [loginError, setLoginError] = useState("");

  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("password123");
  const [regPhone, setRegPhone] = useState("");
  const [regRole, setRegRole] = useState<"user" | "doctor" | "admin">("user");
  const [regLicense, setRegLicense] = useState("");
  const [regSpecialty, setRegSpecialty] = useState("ทันตกรรมทั่วไป (General Dentistry)");
  const [regSuccess, setRegSuccess] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");

    const success = login(loginEmail, loginPassword);
    if (success) {
      router.push("/dashboard");
    } else {
      setLoginError("อีเมลหรือรหัสผ่านไม่ถูกต้อง กรุณาเลือกรหัสจำลองด้านล่างหรือลงทะเบียน");
    }
  };

  const handleQuickLogin = (role: "user" | "doctor" | "admin") => {
    login(role, "password123");
    router.push("/dashboard");
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail) return;

    register({
      name: regName,
      email: regEmail,
      password: regPassword,
      role: regRole,
      phone: regPhone || "081-234-5678",
      licenseNumber: regRole === "doctor" ? regLicense || "ท.98412" : undefined,
      specialty: regRole === "doctor" ? regSpecialty : undefined,
    });

    setRegSuccess(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 1200);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-xl bg-white rounded-xl border border-slate-200 shadow-card p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center mx-auto shadow-md shadow-primary/20">
            <FontAwesomeIcon icon={faTooth} className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
            PROMPT<span className="text-primary font-bold">FUN</span>
          </h1>
          <p className="text-xs text-slate-500 font-normal">
            ระบบคัดกรอง & พาสปอร์ตทันตกรรมดิจิทัล พร้อมระบบหลังบ้านแยกบทบาท
          </p>
        </div>

        {currentUser && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between text-xs font-medium text-emerald-800">
            <span className="flex items-center space-x-1.5">
              <FontAwesomeIcon icon={faCircleCheck} className="w-4 h-4 text-emerald-600 mr-1" />
              <span>เข้าสู่ระบบอยู่: {currentUser.name} ({currentUser.role})</span>
            </span>
            <button
              onClick={() => router.push("/dashboard")}
              className="text-primary font-medium hover:underline flex items-center space-x-1"
            >
              <span>ไประบบหลังบ้าน</span>
              <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3 ml-1" />
            </button>
          </div>
        )}

        <div className="flex p-1 bg-slate-100 rounded-xl">
          <button
            onClick={() => setActiveTab("login")}
            className={`flex-1 py-2 text-xs font-medium rounded-lg transition-all ${
              activeTab === "login"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            เข้าสู่ระบบ (Sign In)
          </button>
          <button
            onClick={() => setActiveTab("register")}
            className={`flex-1 py-2 text-xs font-medium rounded-lg transition-all ${
              activeTab === "register"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            ลงทะเบียนใหม่ (Register)
          </button>
        </div>

        {activeTab === "login" ? (
          <div className="space-y-5">
            <form onSubmit={handleLoginSubmit} className="space-y-3.5">
              {loginError && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl font-normal">
                  {loginError}
                </div>
              )}

              <div>
                <label className="text-xs font-medium text-slate-700 block mb-1">
                  อีเมลผู้ใช้งาน
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full text-xs p-3 pl-9 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    required
                  />
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3.5"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-700 block mb-1">
                  รหัสผ่าน
                </label>
                <div className="relative">
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full text-xs p-3 pl-9 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    required
                  />
                  <FontAwesomeIcon
                    icon={faKey}
                    className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3.5"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-primary hover:bg-primary-dark text-white text-xs font-medium rounded-xl transition shadow-xs flex items-center justify-center space-x-2"
              >
                <span>เข้าสู่ระบบ</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
              </button>
            </form>

            <div className="pt-3 border-t border-slate-100 space-y-2.5">
              <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider block text-center">
                คลิกเลือกบัญชีจำลองทดสอบ (One-Click Demo Roles)
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickLogin("user")}
                  className="p-3 text-left rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/40 transition group"
                >
                  <div className="flex items-center space-x-2 mb-1">
                    <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs">
                      <FontAwesomeIcon icon={faUser} />
                    </div>
                    <span className="text-xs font-semibold text-slate-800 group-hover:text-emerald-700">
                      คนไข้ (User)
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 truncate">patient@promptfun.app</p>
                  <span className="text-[10px] text-emerald-600 font-medium">PW: password123</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickLogin("doctor")}
                  className="p-3 text-left rounded-xl border border-slate-200 hover:border-primary/40 hover:bg-primary-light/30 transition group"
                >
                  <div className="flex items-center space-x-2 mb-1">
                    <div className="w-6 h-6 rounded-lg bg-primary-light text-primary flex items-center justify-center text-xs">
                      <FontAwesomeIcon icon={faUserDoctor} />
                    </div>
                    <span className="text-xs font-semibold text-slate-800 group-hover:text-primary">
                      หมอฟัน (Doctor)
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 truncate">doctor@promptfun.app</p>
                  <span className="text-[10px] text-primary font-medium">PW: password123</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickLogin("admin")}
                  className="p-3 text-left rounded-xl border border-slate-200 hover:border-purple-300 hover:bg-purple-50/40 transition group"
                >
                  <div className="flex items-center space-x-2 mb-1">
                    <div className="w-6 h-6 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center text-xs">
                      <FontAwesomeIcon icon={faUserShield} />
                    </div>
                    <span className="text-xs font-semibold text-slate-800 group-hover:text-purple-700">
                      แอดมิน (Admin)
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 truncate">admin@promptfun.app</p>
                  <span className="text-[10px] text-purple-700 font-medium">PW: password123</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
            {regSuccess && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl font-medium flex items-center space-x-2">
                <FontAwesomeIcon icon={faCircleCheck} className="w-4 h-4 text-emerald-600" />
                <span>ลงทะเบียนสำเร็จ กำลังพาท่านไปยังระบบหลังบ้าน...</span>
              </div>
            )}

            <div>
              <label className="text-xs font-medium text-slate-700 block mb-1">
                เลือกบทบาทของบัญชี (Role)
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setRegRole("user")}
                  className={`py-2 px-3 rounded-xl border text-xs font-medium transition ${
                    regRole === "user"
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  คนไข้ (User)
                </button>
                <button
                  type="button"
                  onClick={() => setRegRole("doctor")}
                  className={`py-2 px-3 rounded-xl border text-xs font-medium transition ${
                    regRole === "doctor"
                      ? "border-primary bg-primary-light/50 text-primary"
                      : "border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  ทันตแพทย์ (Doctor)
                </button>
                <button
                  type="button"
                  onClick={() => setRegRole("admin")}
                  className={`py-2 px-3 rounded-xl border text-xs font-medium transition ${
                    regRole === "admin"
                      ? "border-purple-500 bg-purple-50 text-purple-700"
                      : "border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  ผู้ดูแลระบบ (Admin)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-slate-700 block mb-1">
                  ชื่อ - นามสกุล
                </label>
                <input
                  type="text"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="เช่น สมศรี ใจดี"
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-700 block mb-1">
                  เบอร์โทรศัพท์
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="081-234-5678"
                    className="w-full text-xs p-2.5 pl-8 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary"
                  />
                  <FontAwesomeIcon
                    icon={faPhone}
                    className="w-3 h-3 text-slate-400 absolute left-2.5 top-3"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-slate-700 block mb-1">
                  อีเมล (ใช้เข้าสู่ระบบ)
                </label>
                <input
                  type="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-700 block mb-1">
                  รหัสผ่าน
                </label>
                <input
                  type="password"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="กำหนดรหัสผ่าน"
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary"
                  required
                />
              </div>
            </div>

            {regRole === "doctor" && (
              <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-200/80 space-y-2.5">
                <span className="text-xs font-semibold text-primary block">
                  ข้อมูลวิชาชีพทันตแพทย์
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-[11px] font-medium text-slate-600 block mb-1">
                      เลขที่ใบประกอบวิชาชีพทันตกรรม
                    </label>
                    <input
                      type="text"
                      value={regLicense}
                      onChange={(e) => setRegLicense(e.target.value)}
                      placeholder="เช่น ท.12345"
                      className="w-full text-xs p-2 bg-white border border-slate-200 rounded-xl focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-medium text-slate-600 block mb-1">
                      ความเชี่ยวชาญเฉพาะทาง
                    </label>
                    <input
                      type="text"
                      value={regSpecialty}
                      onChange={(e) => setRegSpecialty(e.target.value)}
                      className="w-full text-xs p-2 bg-white border border-slate-200 rounded-xl focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-primary hover:bg-primary-dark text-white text-xs font-medium rounded-xl transition shadow-xs"
            >
              ยืนยันการลงทะเบียน
            </button>
          </form>
        )}

        <div className="pt-2 text-center">
          <p className="text-[11px] text-slate-400 flex items-center justify-center space-x-1.5">
            <FontAwesomeIcon icon={faShieldHeart} className="w-3.5 h-3.5 text-primary" />
            <span>ข้อมูลจำลองจัดเก็บในเครื่อง (LocalStorage) ปลอดภัย 100%</span>
          </p>
        </div>
      </div>
    </div>
  );
}
