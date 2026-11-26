"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTooth,
  faUserDoctor,
  faUserShield,
  faUser,
  faChartPie,
  faStethoscope,
  faCalendarCheck,
  faClipboardList,
  faComments,
  faClock,
  faArrowRight,
  faRightFromBracket,
  faCircleCheck,
  faTriangleExclamation,
  faHouse,
  faGear,
  faUsers,
  faCoins,
  faShieldHeart,
  faPlus,
  faCheck,
  faFileLines,
  faTrash,
  faDownload,
  faRotateRight,
  faLocationDot,
  faPhone,
  faEnvelope,
  faVideo,
  faMagnifyingGlass,
  faFilter,
  faHospital,
  faBriefcaseMedical,
} from "@fortawesome/free-solid-svg-icons";

export default function DashboardPage() {
  const router = useRouter();
  const {
    currentUser,
    allUsers,
    treatmentRecords,
    symptomReports,
    reservations,
    checkUpState,
    login,
    logout,
    addTreatmentRecord,
    updateRecordStatus,
    deleteTreatmentRecord,
    deleteSymptomReport,
    deleteUser,
    resetAllData,
    addNewDoctor,
    markCheckUpDone,
    setSelectedTooth,
  } = useApp();

  const [activeTab, setActiveTab] = useState<string>("overview");

  const [newToothNum, setNewToothNum] = useState<number>(18);
  const [newTitle, setNewTitle] = useState("Tooth Filling (อุดฟัน)");
  const [newDiagnosis, setNewDiagnosis] = useState("Caries (ฟันผุ)");
  const [newCategory, setNewCategory] = useState<"medical" | "cosmetic">("medical");
  const [newStatus, setNewStatus] = useState<"Done" | "Pending">("Done");
  const [newCost, setNewCost] = useState(800);
  const [newBeforeNote, setNewBeforeNote] = useState("ตรวจพบรอยผุระดับเคลือบฟัน");
  const [newAfterNote, setNewAfterNote] = useState("กรอเนื้อฟันและอุดด้วยวัสดุเรซินเรียบร้อย");
  const [toastMessage, setToastMessage] = useState<string>("");

  const [newDocName, setNewDocName] = useState("");
  const [newDocEmail, setNewDocEmail] = useState("");
  const [newDocPhone, setNewDocPhone] = useState("");
  const [newDocLicense, setNewDocLicense] = useState("");
  const [newDocSpecialty, setNewDocSpecialty] = useState("ทันตกรรมทั่วไป (General Dentistry)");
  const [isAddDoctorModalOpen, setIsAddDoctorModalOpen] = useState(false);

  const [userSearchTerm, setUserSearchTerm] = useState("");
  const [userRoleFilter, setUserRoleFilter] = useState<string>("all");

  const [clinicNameSetting, setClinicNameSetting] = useState("PromptFun Dental Center (สยามสแควร์)");
  const [clinicPhoneSetting, setClinicPhoneSetting] = useState("02-123-4567");
  const [clinicHoursSetting, setClinicHoursSetting] = useState("09:00 - 20:00 น. (ทุกวัน)");

  if (!currentUser) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white p-6 sm:p-8 rounded-xl border border-slate-200 shadow-card text-center space-y-4">
          <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto">
            <FontAwesomeIcon icon={faUserShield} className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-800">กรุณาเข้าสู่ระบบก่อนเข้าสู่ระบบหลังบ้าน</h2>
          <p className="text-xs text-slate-500">
            ระบบหลังบ้านแบ่งตามบทบาท: คนไข้ (User), ทันตแพทย์ (Doctor), หรือแอดมิน (Admin)
          </p>
          <Link
            href="/login"
            className="inline-flex items-center justify-center px-5 py-2.5 bg-primary text-white text-xs font-medium rounded-xl hover:bg-primary-dark transition shadow-xs space-x-1.5"
          >
            <span>ไปหน้าเข้าสู่ระบบ</span>
            <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3 ml-1" />
          </Link>
        </div>
      </div>
    );
  }

  const role = currentUser.role;

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const handleRoleSwitch = (newRole: "user" | "doctor" | "admin") => {
    login(newRole, "password123");
    setActiveTab("overview");
    showToast(`สลับบทบาทเป็น ${newRole === "doctor" ? "ทันตแพทย์" : newRole === "admin" ? "ผู้ดูแลระบบ" : "คนไข้"} สำเร็จ`);
  };

  const handleQuickAddRecord = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = newTitle.split(" (")[0];
    const cleanDiagnosis = newDiagnosis.split(" (")[0];

    const today = new Date();
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const formattedDate = `${today.getDate()} ${months[today.getMonth()]}`;

    addTreatmentRecord({
      toothNumber: newToothNum,
      toothName: `Tooth [${newToothNum}]`,
      category: newCategory,
      title: cleanTitle,
      diagnosis: cleanDiagnosis,
      date: formattedDate,
      time: "10:30 - 11:30 am",
      clinicName: currentUser.clinic || "PromptFun Dental Center",
      dentistName: currentUser.name,
      reservationId: `#RSV${Math.floor(10000 + Math.random() * 90000)}`,
      status: newStatus,
      beforeTreatmentNote: newBeforeNote,
      afterTreatmentNote: newAfterNote,
      componentsAndMedicine: [
        { name: "Standard Materials & Anesthetic", quantity: "1x", cost: newCost },
      ],
      totalCost: newCost,
    });

    showToast(`บันทึกการรักษาซี่ ${newToothNum} ลงพาสปอร์ตเรียบร้อยแล้ว`);
  };

  const handleAddDoctorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocName || !newDocEmail) return;

    addNewDoctor({
      name: newDocName,
      email: newDocEmail,
      phone: newDocPhone || "089-111-2222",
      licenseNumber: newDocLicense || "ท.98499",
      specialty: newDocSpecialty,
    });

    setIsAddDoctorModalOpen(false);
    setNewDocName("");
    setNewDocEmail("");
    setNewDocPhone("");
    setNewDocLicense("");
    showToast("เพิ่มทันตแพทย์ใหม่เข้าสู่ระบบเรียบร้อย");
  };

  const handleExportData = () => {
    const exportData = {
      appName: "PromptFun Dental Passport",
      exportDate: new Date().toISOString(),
      currentUser,
      allUsers,
      treatmentRecords,
      symptomReports,
      reservations,
      checkUpState,
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `promptfun-backup-${Date.now()}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast("ส่งออกข้อมูลระบบ JSON สำเร็จแล้ว");
  };

  const handleResetData = () => {
    if (confirm("ยืนยันการคืนค่าข้อมูลจำลองเริ่มต้นทั้งหมด? ข้อมูลที่บันทึกไว้ใน LocalStorage จะถูกรีเซ็ต")) {
      resetAllData();
      showToast("รีเซ็ตข้อมูลจำลองระบบกลับสู่ค่าเริ่มต้นเรียบร้อย");
    }
  };

  const handleExamineTooth = (toothNumber: number) => {
    setSelectedTooth(toothNumber);
    router.push("/");
  };

  const doctorNav = [
    { id: "overview", label: "ภาพรวมงานแพทย์", icon: faChartPie },
    { id: "symptoms", label: "คิวอาการคนไข้", icon: faTriangleExclamation, badge: symptomReports.length },
    { id: "records", label: "ลงประวัติการรักษา", icon: faStethoscope },
    { id: "consults", label: "คิวปรึกษาออนไลน์", icon: faComments, badge: 1 },
  ];

  const adminNav = [
    { id: "overview", label: "สรุปภาพรวมคลินิก", icon: faChartPie },
    { id: "staff", label: "ทีมแพทย์ & บุคลากร", icon: faUserDoctor, badge: allUsers.filter((u) => u.role === "doctor").length },
    { id: "users", label: "สมาชิกคนไข้ทั้งหมด", icon: faUsers, badge: allUsers.length },
    { id: "settings", label: "ตั้งค่าระบบหลังบ้าน", icon: faGear },
  ];

  const userNav = [
    { id: "overview", label: "พาสปอร์ตของฉัน", icon: faTooth },
    { id: "symptoms", label: "อาการที่ฉันรายงาน", icon: faTriangleExclamation, badge: symptomReports.length },
    { id: "checkup", label: "นัดตรวจฟัน 6 เดือน", icon: faCalendarCheck },
    { id: "records", label: "ประวัติการรักษา", icon: faClipboardList, badge: treatmentRecords.length },
  ];

  const currentNav = role === "doctor" ? doctorNav : role === "admin" ? adminNav : userNav;

  const filteredUsers = allUsers.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(userSearchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearchTerm.toLowerCase()) ||
      u.phone.includes(userSearchTerm);
    const matchesRole = userRoleFilter === "all" || u.role === userRoleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row pb-20 md:pb-8">
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200/90 shrink-0 sticky top-16 h-[calc(100vh-4rem)] p-4 justify-between">
        <div className="space-y-5">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
            <div className="flex items-center space-x-3 mb-2.5">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-10 h-10 rounded-xl object-cover ring-1 ring-slate-200"
              />
              <div className="overflow-hidden">
                <h3 className="text-xs font-semibold text-slate-800 truncate">
                  {currentUser.name}
                </h3>
                <span className="text-[10px] text-slate-500 truncate block">
                  {currentUser.email}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-200/60">
              <span className="text-[10px] text-slate-500 font-medium">บทบาทปัจจุบัน:</span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded-lg font-medium ${
                  role === "doctor"
                    ? "bg-primary-light text-primary"
                    : role === "admin"
                    ? "bg-purple-100 text-purple-700"
                    : "bg-emerald-100 text-emerald-700"
                }`}
              >
                {role === "doctor" ? "ทันตแพทย์" : role === "admin" ? "ผู้ดูแลระบบ" : "คนไข้"}
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider px-2 block mb-1">
              เมนูระบบหลังบ้าน ({role})
            </span>
            {currentNav.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition ${
                    isActive
                      ? "bg-primary text-white shadow-xs"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <FontAwesomeIcon icon={item.icon} className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && (
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-md ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2">
            <span className="text-[10px] font-semibold text-slate-500 block">
              สลับบทบาทจำลอง (Switch Demo Role):
            </span>
            <div className="grid grid-cols-3 gap-1">
              <button
                onClick={() => handleRoleSwitch("user")}
                className={`text-[10px] py-1.5 rounded-lg font-medium transition ${
                  role === "user" ? "bg-emerald-600 text-white" : "bg-white border text-slate-600 hover:bg-slate-100"
                }`}
              >
                คนไข้
              </button>
              <button
                onClick={() => handleRoleSwitch("doctor")}
                className={`text-[10px] py-1.5 rounded-lg font-medium transition ${
                  role === "doctor" ? "bg-primary text-white" : "bg-white border text-slate-600 hover:bg-slate-100"
                }`}
              >
                หมอ
              </button>
              <button
                onClick={() => handleRoleSwitch("admin")}
                className={`text-[10px] py-1.5 rounded-lg font-medium transition ${
                  role === "admin" ? "bg-purple-600 text-white" : "bg-white border text-slate-600 hover:bg-slate-100"
                }`}
              >
                แอดมิน
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-1.5 pt-4 border-t border-slate-100">
          <Link
            href="/"
            className="w-full flex items-center space-x-2 px-3 py-2 text-xs font-medium text-slate-600 hover:text-primary rounded-xl hover:bg-slate-50 transition"
          >
            <FontAwesomeIcon icon={faHouse} className="w-3.5 h-3.5" />
            <span>กลับหน้าพาสปอร์ตหลัก</span>
          </Link>
          <button
            onClick={() => {
              logout();
              router.push("/login");
            }}
            className="w-full flex items-center space-x-2 px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-xl transition"
          >
            <FontAwesomeIcon icon={faRightFromBracket} className="w-3.5 h-3.5" />
            <span>ออกจากระบบ</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 p-4 sm:p-6 md:p-8 max-w-6xl mx-auto w-full space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-xl border border-slate-200/90 shadow-xs">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-medium text-slate-400">ระบบหลังบ้าน</span>
              <span className="text-slate-300">/</span>
              <span className="text-xs font-medium text-primary uppercase">{role} PORTAL</span>
            </div>
            <h1 className="text-lg sm:text-xl font-bold text-slate-800 tracking-tight mt-0.5">
              {role === "doctor"
                ? "ศูนย์ควบคุมทันตกรรมและประวัติคนไข้ (Doctor Console)"
                : role === "admin"
                ? "ศูนย์บริหารจัดการคลินิกและสมาชิก (Clinic Admin Center)"
                : "ศูนย์จัดการสุขภาพฟันและสิทธิประโยชน์ส่วนบุคคล (Personal Portal)"}
            </h1>
          </div>

          <div className="flex items-center space-x-2">
            <Link
              href="/"
              className="inline-flex items-center space-x-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-xl transition"
            >
              <FontAwesomeIcon icon={faTooth} className="w-3 h-3 text-primary" />
              <span>ผังฟัน 32 ซี่</span>
            </Link>
            <button
              onClick={() => handleRoleSwitch(role === "doctor" ? "user" : role === "user" ? "admin" : "doctor")}
              className="inline-flex items-center space-x-1.5 px-3 py-2 bg-primary-light/40 hover:bg-primary-light text-primary text-xs font-medium rounded-xl transition"
            >
              <span>สลับบทบาท</span>
            </button>
          </div>
        </div>

        {toastMessage && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-medium flex items-center space-x-2 animate-fadeIn shadow-xs">
            <FontAwesomeIcon icon={faCircleCheck} className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

        {role === "doctor" && (
          <div className="space-y-6">
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                  <button
                    onClick={() => setActiveTab("symptoms")}
                    className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs text-left hover:border-amber-300 transition group"
                  >
                    <span className="text-xs text-slate-400 font-medium block">คิวรายงานอาการใหม่</span>
                    <span className="text-2xl font-bold text-slate-800 mt-1 block group-hover:text-amber-600">
                      {symptomReports.length}
                    </span>
                    <span className="text-[11px] text-amber-600 font-medium mt-1 flex items-center">
                      <FontAwesomeIcon icon={faTriangleExclamation} className="w-2.5 h-2.5 mr-1" /> ตรวจสอบคิว
                    </span>
                  </button>

                  <button
                    onClick={() => setActiveTab("records")}
                    className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs text-left hover:border-emerald-300 transition group"
                  >
                    <span className="text-xs text-slate-400 font-medium block">หัตถการที่บันทึกแล้ว</span>
                    <span className="text-2xl font-bold text-slate-800 mt-1 block group-hover:text-emerald-600">
                      {treatmentRecords.length}
                    </span>
                    <span className="text-[11px] text-emerald-600 font-medium mt-1 flex items-center">
                      <FontAwesomeIcon icon={faCheck} className="w-2.5 h-2.5 mr-1" /> ประวัติพาสปอร์ต
                    </span>
                  </button>

                  <button
                    onClick={() => setActiveTab("consults")}
                    className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs text-left hover:border-primary/40 transition group"
                  >
                    <span className="text-xs text-slate-400 font-medium block">คนไข้นัดหมาย / ปรึกษา</span>
                    <span className="text-2xl font-bold text-slate-800 mt-1 block group-hover:text-primary">
                      {reservations.length}
                    </span>
                    <span className="text-[11px] text-primary font-medium mt-1">คิวตรวจออนไลน์</span>
                  </button>

                  <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs text-left">
                    <span className="text-xs text-slate-400 font-medium block">เลขที่ใบอนุญาต</span>
                    <span className="text-sm font-semibold text-slate-800 mt-2 block truncate">
                      {currentUser.licenseNumber || "ท.98412"}
                    </span>
                    <span className="text-[11px] text-slate-400 font-normal">สถานะปกติ</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-xs space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2">
                        <FontAwesomeIcon icon={faTriangleExclamation} className="w-3.5 h-3.5 text-amber-500" />
                        <span>อาการที่คนไข้แจ้งล่าสุด (Pre-Screening)</span>
                      </h3>
                      <button
                        onClick={() => setActiveTab("symptoms")}
                        className="text-xs text-primary font-medium hover:underline"
                      >
                        ดูทั้งหมด
                      </button>
                    </div>

                    {symptomReports.length === 0 ? (
                      <p className="text-xs text-slate-400 py-6 text-center">ไม่มีรายการอาการที่รอตรวจ</p>
                    ) : (
                      <div className="space-y-2.5 max-h-[320px] overflow-y-auto no-scrollbar">
                        {symptomReports.slice(0, 3).map((report) => (
                          <div
                            key={report.id}
                            className="p-3.5 bg-slate-50 hover:bg-slate-100/70 rounded-xl border border-slate-200/80 transition space-y-2"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold text-slate-800 flex items-center space-x-1.5">
                                <span className="w-2 h-2 rounded-full bg-amber-500" />
                                <span>{report.toothName}</span>
                              </span>
                              <span className="text-[11px] px-2 py-0.5 rounded-lg bg-amber-100 text-amber-800 font-medium">
                                ปวดระดับ {report.painScale}/10
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {report.symptoms.map((s) => (
                                <span
                                  key={s}
                                  className="text-[10px] px-2 py-0.5 bg-white text-slate-700 rounded-lg border border-slate-200 font-medium"
                                >
                                  {s}
                                </span>
                              ))}
                            </div>
                            <div className="flex items-center justify-end space-x-2 pt-1 border-t border-slate-100">
                              <button
                                onClick={() => {
                                  setNewToothNum(report.toothNumber);
                                  setActiveTab("records");
                                }}
                                className="text-[11px] px-2.5 py-1 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition"
                              >
                                บันทึกการรักษาซี่นี้
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-xs space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2">
                        <FontAwesomeIcon icon={faStethoscope} className="w-3.5 h-3.5 text-emerald-600" />
                        <span>ลงบันทึกการรักษาด่วน (Quick Logger)</span>
                      </h3>
                    </div>

                    <form onSubmit={handleQuickAddRecord} className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] font-medium text-slate-600 block mb-1">
                            หมายเลขซี่ฟัน (FDI)
                          </label>
                          <input
                            type="number"
                            min="11"
                            max="48"
                            value={newToothNum}
                            onChange={(e) => setNewToothNum(Number(e.target.value))}
                            className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary"
                            required
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-medium text-slate-600 block mb-1">
                            ค่าบริการ (บาท)
                          </label>
                          <input
                            type="number"
                            value={newCost}
                            onChange={(e) => setNewCost(Number(e.target.value))}
                            className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[11px] font-medium text-slate-600 block mb-1">
                          การวินิจฉัย (Diagnosis)
                        </label>
                        <input
                          type="text"
                          value={newDiagnosis}
                          onChange={(e) => setNewDiagnosis(e.target.value)}
                          className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary"
                          required
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-medium text-slate-600 block mb-1">
                          หัตถการ (Treatment)
                        </label>
                        <input
                          type="text"
                          value={newTitle}
                          onChange={(e) => setNewTitle(e.target.value)}
                          className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary"
                          required
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium rounded-xl transition shadow-xs"
                      >
                        + ยืนยันบันทึกการรักษาของแพทย์
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "symptoms" && (
              <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-xs space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2">
                      <FontAwesomeIcon icon={faTriangleExclamation} className="w-3.5 h-3.5 text-amber-500" />
                      <span>คิวอาการและปัญหาช่องปากที่คนไข้รายงาน (Pre-Screening Queue)</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      สามารถเปิดดูผังฟันซี่นั้นทันที หรือลงหัตถการเมื่อตรวจเสร็จ
                    </p>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 bg-amber-50 text-amber-700 rounded-lg border border-amber-200">
                    {symptomReports.length} รายการ
                  </span>
                </div>

                {symptomReports.length === 0 ? (
                  <div className="py-12 text-center text-slate-400 text-xs">
                    ไม่มีอาการที่รายงานค้างอยู่ในขณะนี้
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {symptomReports.map((report) => (
                      <div
                        key={report.id}
                        className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                            <h4 className="text-xs font-bold text-slate-800">
                              {report.toothName}
                            </h4>
                          </div>
                          <span className="text-[11px] px-2 py-0.5 rounded-lg bg-amber-100 text-amber-800 font-medium">
                            ระดับความเจ็บ: {report.painScale} / 10
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-1">
                          {report.symptoms.map((s) => (
                            <span
                              key={s}
                              className="text-[10px] px-2 py-0.5 bg-white text-slate-700 rounded-lg border border-slate-200 font-medium"
                            >
                              {s}
                            </span>
                          ))}
                        </div>

                        {report.note && (
                          <p className="text-[11px] text-slate-600 bg-white p-2.5 rounded-lg border border-slate-100 italic">
                            &quot;{report.note}&quot;
                          </p>
                        )}

                        <div className="flex items-center justify-between pt-2 border-t border-slate-200/80">
                          <button
                            onClick={() => handleExamineTooth(report.toothNumber)}
                            className="text-xs text-primary font-medium hover:underline flex items-center space-x-1"
                          >
                            <FontAwesomeIcon icon={faTooth} className="w-3 h-3 mr-1" />
                            <span>ตรวจดูผังฟัน 32 ซี่</span>
                          </button>

                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => {
                                setNewToothNum(report.toothNumber);
                                setActiveTab("records");
                              }}
                              className="px-2.5 py-1 bg-emerald-600 text-white text-xs font-medium rounded-lg hover:bg-emerald-700 transition"
                            >
                              บันทึกการรักษา
                            </button>
                            <button
                              onClick={() => {
                                deleteSymptomReport(report.id);
                                showToast(`ลบรายงานอาการซี่ ${report.toothNumber} แล้ว`);
                              }}
                              title="ลบรายงานเมื่อตรวจเสร็จ"
                              className="p-1 text-slate-400 hover:text-rose-600 transition"
                            >
                              <FontAwesomeIcon icon={faTrash} className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "records" && (
              <div className="space-y-6">
                <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-xs space-y-4">
                  <div className="border-b border-slate-100 pb-3">
                    <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2">
                      <FontAwesomeIcon icon={faStethoscope} className="w-3.5 h-3.5 text-primary" />
                      <span>ลงบันทึกการรักษาฉบับสมบูรณ์ (Clinical Dental Record Logger)</span>
                    </h3>
                  </div>

                  <form onSubmit={handleQuickAddRecord} className="space-y-3.5">
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                      <div>
                        <label className="text-[11px] font-medium text-slate-600 block mb-1">
                          หมายเลขซี่ฟัน (FDI)
                        </label>
                        <input
                          type="number"
                          min="11"
                          max="48"
                          value={newToothNum}
                          onChange={(e) => setNewToothNum(Number(e.target.value))}
                          className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary"
                          required
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-medium text-slate-600 block mb-1">
                          หมวดหมู่
                        </label>
                        <select
                          value={newCategory}
                          onChange={(e) => setNewCategory(e.target.value as "medical" | "cosmetic")}
                          className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                        >
                          <option value="medical">Medical (รักษาโรค)</option>
                          <option value="cosmetic">Cosmetic (เพื่อความงาม)</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[11px] font-medium text-slate-600 block mb-1">
                          สถานะ
                        </label>
                        <select
                          value={newStatus}
                          onChange={(e) => setNewStatus(e.target.value as "Done" | "Pending")}
                          className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                        >
                          <option value="Done">Done (เสร็จสิ้น)</option>
                          <option value="Pending">Pending (รอติดตามผล)</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[11px] font-medium text-slate-600 block mb-1">
                          ค่าบริการ (บาท)
                        </label>
                        <input
                          type="number"
                          value={newCost}
                          onChange={(e) => setNewCost(Number(e.target.value))}
                          className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-medium text-slate-600 block mb-1">
                          หัตถการ (Treatment Title)
                        </label>
                        <input
                          type="text"
                          value={newTitle}
                          onChange={(e) => setNewTitle(e.target.value)}
                          className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                          required
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-medium text-slate-600 block mb-1">
                          การวินิจฉัย (Diagnosis)
                        </label>
                        <input
                          type="text"
                          value={newDiagnosis}
                          onChange={(e) => setNewDiagnosis(e.target.value)}
                          className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-medium text-slate-600 block mb-1">
                          บันทึกก่อนการรักษา
                        </label>
                        <textarea
                          value={newBeforeNote}
                          onChange={(e) => setNewBeforeNote(e.target.value)}
                          rows={2}
                          className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-medium text-slate-600 block mb-1">
                          บันทึกหลังการรักษา
                        </label>
                        <textarea
                          value={newAfterNote}
                          onChange={(e) => setNewAfterNote(e.target.value)}
                          rows={2}
                          className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-primary hover:bg-primary-dark text-white text-xs font-medium rounded-xl transition shadow-xs"
                    >
                      + บันทึกประวัติการรักษาของแพทย์ลงพาสปอร์ต
                    </button>
                  </form>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-xs space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h3 className="text-sm font-bold text-slate-800">
                      รายการประวัติการรักษาทั้งหมดในระบบ ({treatmentRecords.length} รายการ)
                    </h3>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-100 text-slate-400 font-medium">
                          <th className="pb-2.5">ซี่ฟัน</th>
                          <th className="pb-2.5">หัตถการ</th>
                          <th className="pb-2.5">การวินิจฉัย</th>
                          <th className="pb-2.5">วันที่</th>
                          <th className="pb-2.5">สถานะ</th>
                          <th className="pb-2.5">ค่าใช้จ่าย</th>
                          <th className="pb-2.5 text-right">การจัดการ</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        {treatmentRecords.map((rec) => (
                          <tr key={rec.id} className="hover:bg-slate-50/60">
                            <td className="py-2.5 font-bold text-primary">[{rec.toothNumber}]</td>
                            <td className="py-2.5 font-medium">{rec.title}</td>
                            <td className="py-2.5 text-slate-500">{rec.diagnosis}</td>
                            <td className="py-2.5 text-slate-500">{rec.date}</td>
                            <td className="py-2.5">
                              <button
                                onClick={() => {
                                  const next = rec.status === "Done" ? "Pending" : "Done";
                                  updateRecordStatus(rec.id, next);
                                  showToast(`เปลี่ยนสถานะเป็น ${next}`);
                                }}
                                className={`text-[10px] px-2 py-0.5 rounded-md font-medium ${
                                  rec.status === "Done"
                                    ? "bg-emerald-100 text-emerald-700"
                                    : "bg-amber-100 text-amber-700"
                                }`}
                              >
                                {rec.status}
                              </button>
                            </td>
                            <td className="py-2.5 font-medium">฿{rec.totalCost.toLocaleString()}</td>
                            <td className="py-2.5 text-right space-x-2">
                              <Link
                                href={`/records/${rec.id}`}
                                className="text-primary hover:underline font-medium"
                              >
                                ดูรายละเอียด
                              </Link>
                              <button
                                onClick={() => {
                                  deleteTreatmentRecord(rec.id);
                                  showToast("ลบประวัติการรักษาเรียบร้อย");
                                }}
                                className="text-slate-400 hover:text-rose-600 transition"
                              >
                                <FontAwesomeIcon icon={faTrash} className="w-3 h-3" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "consults" && (
              <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-xs space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2">
                      <FontAwesomeIcon icon={faComments} className="w-3.5 h-3.5 text-primary" />
                      <span>คิวการปรึกษาทันตกรรมออนไลน์ (Tele-Dental Queue)</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      พร้อมห้องสนทนาและเชื่อมต่อระบบวิดีโอคอลตรวจอาการคนไข้
                    </p>
                  </div>
                  <Link
                    href="/consult"
                    className="px-3.5 py-1.5 bg-primary text-white text-xs font-medium rounded-xl hover:bg-primary-dark transition flex items-center space-x-1.5"
                  >
                    <FontAwesomeIcon icon={faVideo} className="w-3 h-3" />
                    <span>เข้าสู่ห้องตรวจสด</span>
                  </Link>
                </div>

                <div className="p-4 bg-blue-50/50 border border-blue-200/60 rounded-xl flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center">
                      <FontAwesomeIcon icon={faUser} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-800">คนไข้: สมศรี ใจดี (รอตรวจ)</h4>
                      <p className="text-[11px] text-slate-500">
                        อาการ: เสียวฟันกรามซ้ายล่าง [36] เมื่อดื่มน้ำเย็น • แนบพาสปอร์ตฟันแล้ว
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/consult"
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium rounded-xl transition"
                  >
                    เปิดแชท & วิดีโอคอล
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}

        {role === "admin" && (
          <div className="space-y-6">
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                  <button
                    onClick={() => setActiveTab("users")}
                    className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs text-left hover:border-purple-300 transition group"
                  >
                    <span className="text-xs text-slate-400 font-medium block">ผู้ใช้งานทั้งหมด</span>
                    <span className="text-2xl font-bold text-slate-800 mt-1 block group-hover:text-purple-600">
                      {allUsers.length}
                    </span>
                    <span className="text-[11px] text-slate-500 font-normal mt-1">คนไข้ & บุคลากร</span>
                  </button>

                  <button
                    onClick={() => setActiveTab("staff")}
                    className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs text-left hover:border-primary/40 transition group"
                  >
                    <span className="text-xs text-slate-400 font-medium block">ทันตแพทย์ในสังกัด</span>
                    <span className="text-2xl font-bold text-slate-800 mt-1 block group-hover:text-primary">
                      {allUsers.filter((u) => u.role === "doctor").length}
                    </span>
                    <span className="text-[11px] text-primary font-medium mt-1">ใบอนุญาตถูกต้อง</span>
                  </button>

                  <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs">
                    <span className="text-xs text-slate-400 font-medium block">ประวัติการรักษาทั้งหมด</span>
                    <span className="text-2xl font-bold text-slate-800 mt-1 block">{treatmentRecords.length}</span>
                    <span className="text-[11px] text-emerald-600 font-medium mt-1">ในฐานข้อมูล Mock</span>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs">
                    <span className="text-xs text-slate-400 font-medium block">ยอดค่าบริการรวม</span>
                    <span className="text-xl font-bold text-slate-800 mt-1 block">
                      ฿{treatmentRecords.reduce((acc, curr) => acc + (curr.totalCost || 0), 0).toLocaleString()}
                    </span>
                    <span className="text-[11px] text-emerald-600 font-medium mt-1">เบิกประกันสังคมได้</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-xs space-y-3">
                    <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2">
                      <FontAwesomeIcon icon={faHospital} className="w-3.5 h-3.5 text-purple-600" />
                      <span>สถานะระบบคลินิกวันนี้</span>
                    </h3>
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl">
                        <span className="text-slate-600">ยูนิตทำฟัน (Dental Chairs)</span>
                        <span className="text-emerald-600 font-medium">พร้อมใช้งาน 6 / 6 ยูนิต</span>
                      </div>
                      <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl">
                        <span className="text-slate-600">เครื่องอบฆ่าเชื้อ (Autoclave Sterilization)</span>
                        <span className="text-emerald-600 font-medium">ผ่านเกณฑ์มาตรฐานกระทรวงฯ</span>
                      </div>
                      <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl">
                        <span className="text-slate-600">การเชื่อมต่อเบิกสิทธิ์ประกันสังคม</span>
                        <span className="text-primary font-medium">Online (API Ready)</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-xs space-y-3">
                    <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2">
                      <FontAwesomeIcon icon={faGear} className="w-3.5 h-3.5 text-slate-500" />
                      <span>คำสั่งด่วนสำหรับผู้ดูแลระบบ</span>
                    </h3>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        onClick={() => setIsAddDoctorModalOpen(true)}
                        className="p-3 bg-purple-50 hover:bg-purple-100/70 border border-purple-200 rounded-xl text-left transition"
                      >
                        <FontAwesomeIcon icon={faPlus} className="w-3.5 h-3.5 text-purple-600 mb-1" />
                        <span className="text-xs font-semibold text-purple-900 block">+ เพิ่มทันตแพทย์</span>
                        <span className="text-[10px] text-purple-700">ออกรหัสบัญชีหมอ</span>
                      </button>

                      <button
                        onClick={handleExportData}
                        className="p-3 bg-blue-50 hover:bg-blue-100/70 border border-blue-200 rounded-xl text-left transition"
                      >
                        <FontAwesomeIcon icon={faDownload} className="w-3.5 h-3.5 text-primary mb-1" />
                        <span className="text-xs font-semibold text-blue-900 block">สำรองข้อมูล</span>
                        <span className="text-[10px] text-blue-700">Export JSON Dump</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "staff" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                  <div>
                    <h3 className="text-sm font-bold text-slate-800">
                      รายชื่อทันตแพทย์และบุคลากรทางคลินิก (Doctor & Staff Roster)
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      จัดการรายชื่อแพทย์ เลขที่ใบอนุญาต และความเชี่ยวชาญเฉพาะทาง
                    </p>
                  </div>
                  <button
                    onClick={() => setIsAddDoctorModalOpen(true)}
                    className="px-3.5 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-medium rounded-xl transition flex items-center space-x-1.5 shadow-xs"
                  >
                    <FontAwesomeIcon icon={faPlus} className="w-3 h-3" />
                    <span>เพิ่มทันตแพทย์ใหม่</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {allUsers
                    .filter((u) => u.role === "doctor")
                    .map((doc) => (
                      <div
                        key={doc.id}
                        className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs flex items-start justify-between"
                      >
                        <div className="flex items-start space-x-3">
                          <img
                            src={doc.avatar}
                            alt=""
                            className="w-12 h-12 rounded-xl object-cover ring-1 ring-slate-200"
                          />
                          <div className="space-y-0.5">
                            <div className="flex items-center space-x-2">
                              <h4 className="text-xs font-bold text-slate-800">{doc.name}</h4>
                              <span className="text-[10px] px-2 py-0.2 bg-blue-50 text-primary font-medium rounded-md">
                                ทันตแพทย์
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500 font-medium">{doc.specialty || "ทันตกรรมทั่วไป"}</p>
                            <p className="text-[10px] text-slate-400">
                              เลขใบอนุญาต: {doc.licenseNumber || "ท.98412"} • โทร {doc.phone}
                            </p>
                            <p className="text-[10px] text-slate-400">อีเมล: {doc.email}</p>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            deleteUser(doc.id);
                            showToast(`ลบบัญชี ${doc.name} เรียบร้อยแล้ว`);
                          }}
                          title="ลบบัญชีบุคลากรนี้"
                          className="p-1.5 text-slate-300 hover:text-rose-600 transition"
                        >
                          <FontAwesomeIcon icon={faTrash} className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {activeTab === "users" && (
              <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="text-sm font-bold text-slate-800">
                      รายชื่อสมาชิกคนไข้และบัญชีทั้งหมดในระบบ
                    </h3>
                    <p className="text-xs text-slate-400">
                      พาสปอร์ตฟันดิจิทัลและการเชื่อมต่อสิทธิประโยชน์ ({filteredUsers.length} คน)
                    </p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="ค้นหาชื่อ, อีเมล, เบอร์..."
                        value={userSearchTerm}
                        onChange={(e) => setUserSearchTerm(e.target.value)}
                        className="text-xs p-2 pl-7 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                      />
                      <FontAwesomeIcon
                        icon={faMagnifyingGlass}
                        className="w-3 h-3 text-slate-400 absolute left-2.5 top-2.5"
                      />
                    </div>

                    <select
                      value={userRoleFilter}
                      onChange={(e) => setUserRoleFilter(e.target.value)}
                      className="text-xs p-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                    >
                      <option value="all">ทุกบทบาท</option>
                      <option value="user">เฉพาะคนไข้ (User)</option>
                      <option value="doctor">เฉพาะหมอ (Doctor)</option>
                      <option value="admin">เฉพาะแอดมิน (Admin)</option>
                    </select>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-400 font-medium">
                        <th className="pb-2.5">ชื่อ-นามสกุล</th>
                        <th className="pb-2.5">อีเมลบัญชี</th>
                        <th className="pb-2.5">บทบาท (Role)</th>
                        <th className="pb-2.5">เบอร์โทร</th>
                        <th className="pb-2.5">สิทธิประกันสังคมคงเหลือ</th>
                        <th className="pb-2.5 text-right">การจัดการ</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {filteredUsers.map((user) => (
                        <tr key={user.id} className="hover:bg-slate-50/60">
                          <td className="py-2.5 font-medium flex items-center space-x-2">
                            <img
                              src={user.avatar}
                              alt=""
                              className="w-6 h-6 rounded-lg object-cover"
                            />
                            <span>{user.name}</span>
                          </td>
                          <td className="py-2.5 text-slate-500">{user.email}</td>
                          <td className="py-2.5">
                            <span
                              className={`px-2 py-0.5 rounded-lg text-[10px] font-medium ${
                                user.role === "doctor"
                                  ? "bg-primary-light text-primary"
                                  : user.role === "admin"
                                  ? "bg-purple-100 text-purple-700"
                                  : "bg-emerald-100 text-emerald-700"
                              }`}
                            >
                              {user.role}
                            </span>
                          </td>
                          <td className="py-2.5 text-slate-500">{user.phone}</td>
                          <td className="py-2.5 font-mono text-emerald-600 font-medium">
                            ฿{user.socialSecurityBenefitRemaining || 900}
                          </td>
                          <td className="py-2.5 text-right">
                            <button
                              onClick={() => {
                                deleteUser(user.id);
                                showToast(`ลบผู้ใช้ ${user.name} แล้ว`);
                              }}
                              className="text-slate-300 hover:text-rose-600 transition"
                            >
                              <FontAwesomeIcon icon={faTrash} className="w-3 h-3" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === "settings" && (
              <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-xs space-y-6">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2">
                    <FontAwesomeIcon icon={faGear} className="w-3.5 h-3.5 text-slate-600" />
                    <span>การตั้งค่าข้อมูลคลินิกและระบบจำลอง (Mock System Settings)</span>
                  </h3>
                </div>

                <div className="space-y-4 max-w-lg">
                  <div>
                    <label className="text-xs font-medium text-slate-700 block mb-1">
                      ชื่อสถานพยาบาล / คลินิก
                    </label>
                    <input
                      type="text"
                      value={clinicNameSetting}
                      onChange={(e) => setClinicNameSetting(e.target.value)}
                      className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-medium text-slate-700 block mb-1">
                        เบอร์โทรศัพท์คลินิก
                      </label>
                      <input
                        type="text"
                        value={clinicPhoneSetting}
                        onChange={(e) => setClinicPhoneSetting(e.target.value)}
                        className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-slate-700 block mb-1">
                        เวลาเปิดทำการ
                      </label>
                      <input
                        type="text"
                        value={clinicHoursSetting}
                        onChange={(e) => setClinicHoursSetting(e.target.value)}
                        className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => showToast("บันทึกการตั้งค่าข้อมูลคลินิกสำเร็จ")}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium rounded-xl transition shadow-xs"
                  >
                    บันทึกข้อมูลคลินิก
                  </button>
                </div>

                <div className="pt-6 border-t border-slate-100 space-y-3">
                  <h4 className="text-xs font-bold text-slate-800">
                    เครื่องมือจัดการฐานข้อมูลจำลอง (Mock Database Tools)
                  </h4>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={handleExportData}
                      className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-xl transition flex items-center space-x-1.5"
                    >
                      <FontAwesomeIcon icon={faDownload} className="w-3.5 h-3.5" />
                      <span>ส่งออกไฟล์ฐานข้อมูล JSON</span>
                    </button>

                    <button
                      onClick={handleResetData}
                      className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-medium rounded-xl transition flex items-center space-x-1.5 border border-rose-200"
                    >
                      <FontAwesomeIcon icon={faRotateRight} className="w-3.5 h-3.5" />
                      <span>รีเซ็ตข้อมูล Mock ทั้งหมด (Factory Reset)</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {role === "user" && (
          <div className="space-y-6">
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  <button
                    onClick={() => setActiveTab("checkup")}
                    className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs text-left hover:border-primary/40 transition group"
                  >
                    <span className="text-xs text-slate-400 font-medium block">นัดตรวจฟันครั้งถัดไป</span>
                    <span className="text-2xl font-bold text-slate-800 mt-1 block group-hover:text-primary">
                      อีก {checkUpState.daysRemaining} วัน
                    </span>
                    <span className="text-[11px] text-primary font-medium mt-1">
                      รอบนัด {checkUpState.nextCheckUpDate}
                    </span>
                  </button>

                  <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs">
                    <span className="text-xs text-slate-400 font-medium block">สิทธิประกันสังคมทำฟันคงเหลือ</span>
                    <span className="text-2xl font-bold text-emerald-600 mt-1 block">
                      ฿{currentUser.socialSecurityBenefitRemaining || 900}
                    </span>
                    <span className="text-[11px] text-slate-500 font-normal mt-1">
                      ไม่ต้องสำรองจ่ายเมื่อเข้าคลินิกคู่สัญญา
                    </span>
                  </div>

                  <button
                    onClick={() => setActiveTab("symptoms")}
                    className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs text-left hover:border-amber-300 transition group"
                  >
                    <span className="text-xs text-slate-400 font-medium block">อาการฟันที่รายงานไว้</span>
                    <span className="text-2xl font-bold text-slate-800 mt-1 block group-hover:text-amber-600">
                      {symptomReports.length} ซี่
                    </span>
                    <span className="text-[11px] text-amber-600 font-medium mt-1">
                      ทันตแพทย์สามารถตรวจดูได้ทันที
                    </span>
                  </button>
                </div>

                <div className="p-5 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/70 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-slate-800">
                      ต้องการปรึกษาทันตแพทย์หรือตรวจดูผังฟัน 32 ซี่?
                    </h3>
                    <p className="text-xs text-slate-500">
                      สามารถเปิดดูประวัติและรายงานอาการเจ็บฟันลงบนตำแหน่งจริงของฟันแต่ละซี่ได้ทันที
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Link
                      href="/"
                      className="px-4 py-2 bg-primary text-white text-xs font-medium rounded-xl hover:bg-primary-dark transition shadow-xs"
                    >
                      เปิดผังฟัน 3D
                    </Link>
                    <Link
                      href="/consult"
                      className="px-4 py-2 bg-white text-slate-700 text-xs font-medium rounded-xl hover:bg-slate-50 transition border border-slate-200"
                    >
                      ปรึกษาทันตแพทย์
                    </Link>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-xs space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h3 className="text-sm font-bold text-slate-800">
                      ประวัติการรักษาล่าสุดของฉัน
                    </h3>
                    <button
                      onClick={() => setActiveTab("records")}
                      className="text-xs text-primary font-medium hover:underline"
                    >
                      ดูทั้งหมด ({treatmentRecords.length})
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {treatmentRecords.slice(0, 3).map((rec) => (
                      <Link
                        key={rec.id}
                        href={`/records/${rec.id}`}
                        className="block p-3.5 bg-slate-50 hover:bg-slate-100/80 rounded-xl border border-slate-200/80 transition"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <span className="text-xs font-semibold text-slate-800">
                              {rec.title}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded-md bg-blue-50 text-primary font-medium">
                              ซี่ {rec.toothNumber}
                            </span>
                          </div>
                          <span
                            className={`text-[11px] font-medium ${
                              rec.status === "Done" ? "text-emerald-600" : "text-amber-600"
                            }`}
                          >
                            {rec.status}
                          </span>
                        </div>
                        <div className="mt-1 flex items-center justify-between text-[11px] text-slate-400">
                          <span>{rec.clinicName} • {rec.dentistName}</span>
                          <span>{rec.date}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "symptoms" && (
              <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-xs space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2">
                      <FontAwesomeIcon icon={faTriangleExclamation} className="w-3.5 h-3.5 text-amber-500" />
                      <span>รายการอาการที่ฉันได้รายงานไว้ (My Symptom Pre-screening)</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      ข้อมูลอาการเหล่านี้จะแสดงให้ทันตแพทย์เห็นเมื่อคุณเข้ารับการตรวจหรือปรึกษา
                    </p>
                  </div>
                  <Link
                    href="/"
                    className="px-3.5 py-1.5 bg-primary text-white text-xs font-medium rounded-xl hover:bg-primary-dark transition"
                  >
                    + รายงานซี่ใหม่บนผังฟัน
                  </Link>
                </div>

                {symptomReports.length === 0 ? (
                  <div className="py-12 text-center text-slate-400 text-xs">
                    ยังไม่มีรายงานอาการปวดฟันในขณะนี้
                  </div>
                ) : (
                  <div className="space-y-3">
                    {symptomReports.map((sym) => (
                      <div
                        key={sym.id}
                        className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center space-x-2">
                            <span className="text-xs font-bold text-slate-800">
                              {sym.toothName}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 font-medium">
                              ปวดระดับ {sym.painScale}/10
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {sym.symptoms.map((s) => (
                              <span
                                key={s}
                                className="text-[10px] px-2 py-0.5 bg-white text-slate-700 rounded-md border border-slate-200"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                          {sym.note && (
                            <p className="text-[11px] text-slate-500 italic">&quot;{sym.note}&quot;</p>
                          )}
                        </div>

                        <div className="flex items-center space-x-2 shrink-0">
                          <button
                            onClick={() => handleExamineTooth(sym.toothNumber)}
                            className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 text-xs font-medium rounded-xl hover:bg-slate-50 transition"
                          >
                            ดูบนผังฟัน
                          </button>
                          <button
                            onClick={() => {
                              deleteSymptomReport(sym.id);
                              showToast(`ลบรายงานอาการซี่ ${sym.toothNumber} แล้ว`);
                            }}
                            title="ลบรายงานเมื่อหายแล้ว"
                            className="p-2 text-slate-400 hover:text-rose-600 transition"
                          >
                            <FontAwesomeIcon icon={faTrash} className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "checkup" && (
              <div className="space-y-6">
                <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-xs space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2">
                      <FontAwesomeIcon icon={faCalendarCheck} className="w-3.5 h-3.5 text-primary" />
                      <span>ระบบนัดตรวจฟันประจำ 6 เดือน</span>
                    </h3>
                  </div>

                  <div className="p-4 bg-blue-50/50 rounded-xl border border-blue-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-xs text-primary font-semibold block">สถานะรอบการตรวจ</span>
                      <h4 className="text-lg font-bold text-slate-800 mt-0.5">
                        อีก {checkUpState.daysRemaining} วัน ถึงรอบตรวจฟัน
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        ตรวจครั้งล่าสุด: {checkUpState.lastCheckUpDate} • กำหนดครั้งถัดไป: {checkUpState.nextCheckUpDate}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        markCheckUpDone();
                        showToast("อัปเดตสถานะว่าตรวจสุขภาพฟันเรียบร้อยแล้ว (+6 เดือน)");
                      }}
                      className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium rounded-xl transition shadow-xs flex items-center space-x-1.5 shrink-0"
                    >
                      <FontAwesomeIcon icon={faCheck} className="w-3.5 h-3.5" />
                      <span>อัปเดตว่าตรวจแล้ววันนี้</span>
                    </button>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-xs space-y-4">
                  <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2">
                    <FontAwesomeIcon icon={faShieldHeart} className="w-3.5 h-3.5 text-emerald-600" />
                    <span>สิทธิทันตกรรมประกันสังคม 900 บาท/ปี</span>
                  </h3>

                  <div className="p-4 bg-emerald-50/50 rounded-xl border border-emerald-200/80 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-600 block">วงเงินคงเหลือปีปัจจุบัน:</span>
                      <span className="text-2xl font-bold text-emerald-600 font-mono">
                        ฿{currentUser.socialSecurityBenefitRemaining || 900}
                      </span>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        สามารถใช้ได้ทันทีโดยไม่ต้องสำรองจ่ายที่คลินิกคู่สัญญา
                      </p>
                    </div>
                    <Link
                      href="/clinics"
                      className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium rounded-xl transition shadow-xs"
                    >
                      ค้นหาคลินิกใกล้ฉัน
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "records" && (
              <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-xs space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2">
                    <FontAwesomeIcon icon={faClipboardList} className="w-3.5 h-3.5 text-primary" />
                    <span>ประวัติการรักษาทั้งหมดในพาสปอร์ตฟันของฉัน</span>
                  </h3>
                  <span className="text-xs text-slate-400 font-medium">
                    {treatmentRecords.length} รายการ
                  </span>
                </div>

                <div className="space-y-3">
                  {treatmentRecords.map((rec) => (
                    <div
                      key={rec.id}
                      className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2 hover:bg-slate-100/70 transition"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-bold text-slate-800">
                            {rec.title}
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-blue-50 text-primary font-medium">
                            ซี่ {rec.toothNumber} ({rec.toothName.split("[")[0]})
                          </span>
                        </div>
                        <span
                          className={`text-[11px] font-medium ${
                            rec.status === "Done" ? "text-emerald-600" : "text-amber-600"
                          }`}
                        >
                          {rec.status}
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-600">
                        การวินิจฉัย: {rec.diagnosis} • คลินิก: {rec.clinicName} (หมอ: {rec.dentistName})
                      </p>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-200/80 text-xs">
                        <span className="text-slate-400 text-[11px]">วันที่รักษา: {rec.date}</span>
                        <div className="flex items-center space-x-3">
                          <span className="font-semibold text-slate-700">
                            ฿{rec.totalCost.toLocaleString()}
                          </span>
                          <Link
                            href={`/records/${rec.id}`}
                            className="text-primary font-medium hover:underline"
                          >
                            ดูรายละเอียดฉบับเต็ม
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {isAddDoctorModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-xl max-w-md w-full p-5 space-y-4 shadow-xl border border-slate-200">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h3 className="text-sm font-bold text-slate-800">
                  เพิ่มทันตแพทย์ใหม่เข้าสู่ระบบ
                </h3>
                <button
                  onClick={() => setIsAddDoctorModalOpen(false)}
                  className="text-xs text-slate-400 hover:text-slate-600"
                >
                  ปิด
                </button>
              </div>

              <form onSubmit={handleAddDoctorSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="font-medium text-slate-700 block mb-1">ชื่อทันตแพทย์</label>
                  <input
                    type="text"
                    placeholder="เช่น ทพ. ธนกฤต วิเศษศิลป์"
                    value={newDocName}
                    onChange={(e) => setNewDocName(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary"
                    required
                  />
                </div>

                <div>
                  <label className="font-medium text-slate-700 block mb-1">อีเมลเข้าใช้งาน</label>
                  <input
                    type="email"
                    placeholder="doctor@promptfun.app"
                    value={newDocEmail}
                    onChange={(e) => setNewDocEmail(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="font-medium text-slate-700 block mb-1">เบอร์โทร</label>
                    <input
                      type="tel"
                      placeholder="081-999-8888"
                      value={newDocPhone}
                      onChange={(e) => setNewDocPhone(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-medium text-slate-700 block mb-1">เลขที่ใบอนุญาต</label>
                    <input
                      type="text"
                      placeholder="ท.98412"
                      value={newDocLicense}
                      onChange={(e) => setNewDocLicense(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-medium text-slate-700 block mb-1">สาขาความเชี่ยวชาญ</label>
                  <input
                    type="text"
                    value={newDocSpecialty}
                    onChange={(e) => setNewDocSpecialty(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                  />
                </div>

                <div className="flex items-center space-x-2 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-xl transition"
                  >
                    บันทึกทันตแพทย์
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAddDoctorModalOpen(false)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition"
                  >
                    ยกเลิก
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 flex items-center justify-around shadow-lg">
        {currentNav.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center py-1 px-2 rounded-lg text-[10px] font-medium transition ${
                isActive ? "text-primary font-semibold" : "text-slate-400 hover:text-slate-700"
              }`}
            >
              <FontAwesomeIcon icon={item.icon} className="w-4 h-4 mb-0.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
        <Link
          href="/"
          className="flex flex-col items-center py-1 px-2 rounded-lg text-[10px] font-medium text-slate-400 hover:text-slate-700"
        >
          <FontAwesomeIcon icon={faHouse} className="w-4 h-4 mb-0.5" />
          <span>หน้าแรก</span>
        </Link>
      </nav>
    </div>
  );
}
