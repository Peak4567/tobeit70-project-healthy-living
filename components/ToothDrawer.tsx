"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { TEETH_DATA } from "@/lib/mockData";
import { TreatmentCategory, TreatmentStatus } from "@/lib/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTooth,
  faCheck,
  faHourglassHalf,
  faFileLines,
  faCirclePlus,
  faXmark,
  faFire,
  faCircleCheck,
  faTriangleExclamation,
  faUserDoctor,
  faStethoscope,
  faCoins,
} from "@fortawesome/free-solid-svg-icons";

const COMMON_SYMPTOMS = [
  "เสียวฟันเมื่อโดนของเย็น",
  "เสียวฟันเมื่อโดนของร้อน",
  "ปวดตุบๆ ตอนกลางคืน",
  "เหงือกบวมแดง",
  "กัดหรือเคี้ยวอาหารแล้วเจ็บ",
  "เศษอาหารติดซอกฟันบ่อย",
];

const COMMON_TREATMENTS = [
  "Tooth Filling (อุดฟัน)",
  "Tooth Scaling (ขูดหินปูน)",
  "Root Canal (รักษารากฟัน)",
  "Crown / Bridge (ครอบฟัน)",
  "Extraction (ถอนฟัน)",
  "Teeth Whitening (ฟอกสีฟัน)",
  "Dental Veneer (วีเนียร์)",
];

export const ToothDrawer: React.FC = () => {
  const {
    selectedTooth,
    setSelectedTooth,
    treatmentRecords,
    symptomReports,
    addSymptomReport,
    addTreatmentRecord,
    activeCategory,
    currentUser,
  } = useApp();

  const [isReporting, setIsReporting] = useState(false);
  const [isAddingDoctorRecord, setIsAddingDoctorRecord] = useState(false);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [painScale, setPainScale] = useState<number>(5);
  const [reportNote, setReportNote] = useState<string>("");
  const [savedSuccess, setSavedSuccess] = useState<string>("");

  const [treatmentTitle, setTreatmentTitle] = useState(COMMON_TREATMENTS[0]);
  const [diagnosis, setDiagnosis] = useState("Caries (ฟันผุ)");
  const [category, setCategory] = useState<TreatmentCategory>("medical");
  const [status, setStatus] = useState<TreatmentStatus>("Done");
  const [beforeNote, setBeforeNote] = useState("ตรวจพบรอยผุระดับเคลือบฟัน");
  const [afterNote, setAfterNote] = useState("กรอเนื้อฟันผุออกและอุดด้วยคอมโพสิตเรซินเรียบร้อย");
  const [medicine, setMedicine] = useState("Composite Resin & Anesthetic");
  const [cost, setCost] = useState<number>(800);

  if (!selectedTooth) return null;

  const isDoctorOrAdmin =
    currentUser?.role === "doctor" ||
    currentUser?.role === "admin";

  const toothInfo = TEETH_DATA.find((t) => t.id === selectedTooth);
  const filteredRecords = treatmentRecords.filter(
    (r) => r.toothNumber === selectedTooth && r.category === activeCategory
  );
  const currentSymptoms = symptomReports.filter(
    (s) => s.toothNumber === selectedTooth
  );

  const toggleSymptom = (sym: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(sym) ? prev.filter((s) => s !== sym) : [...prev, sym]
    );
  };

  const handleSaveSymptom = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedSymptoms.length === 0 && !reportNote) return;

    addSymptomReport({
      toothNumber: selectedTooth,
      toothName: `${toothInfo?.nameEn || "Tooth"} [${selectedTooth}]`,
      symptoms: selectedSymptoms.length > 0 ? selectedSymptoms : ["มีอาการผิดปกติทั่วไป"],
      painScale,
      note: reportNote,
    });

    setIsReporting(false);
    setSelectedSymptoms([]);
    setReportNote("");
    setSavedSuccess("บันทึกรายงานอาการสำเร็จ");
    setTimeout(() => setSavedSuccess(""), 3000);
  };

  const handleSaveDoctorRecord = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = treatmentTitle.split(" (")[0];
    const cleanDiagnosis = diagnosis.split(" (")[0];

    const today = new Date();
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const formattedDate = `${today.getDate()} ${months[today.getMonth()]}`;

    addTreatmentRecord({
      toothNumber: selectedTooth,
      toothName: `${toothInfo?.nameEn || "Tooth"} [${selectedTooth}]`,
      category,
      title: cleanTitle,
      diagnosis: cleanDiagnosis,
      date: formattedDate,
      time: "10:00 - 11:00 am",
      clinicName: currentUser?.clinic || "PromptFun Dental Center",
      dentistName: currentUser?.name || "Drg. Specialist",
      reservationId: `#RSV${Math.floor(10000 + Math.random() * 90000)}`,
      status,
      beforeTreatmentNote: beforeNote,
      afterTreatmentNote: afterNote,
      componentsAndMedicine: [
        {
          name: medicine || "Standard Dental Component",
          quantity: "1x",
          cost: cost,
        },
      ],
      totalCost: cost,
    });

    setIsAddingDoctorRecord(false);
    setSavedSuccess("บันทึกประวัติการรักษาโดยแพทย์สำเร็จ");
    setTimeout(() => setSavedSuccess(""), 3000);
  };

  return (
    <div className="w-full bg-white rounded-xl border border-slate-200/90 shadow-elevated overflow-hidden transition-all duration-300">
      <div className="pt-3 pb-2.5 px-5 flex flex-col items-center border-b border-slate-100">
        <div className="w-10 h-1 bg-slate-200 rounded-full mb-3" />
        <div className="w-full flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <h2 className="text-base font-semibold text-slate-800">
              {toothInfo?.nameEn || `Tooth`}
            </h2>
            <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-xl border border-primary/30 text-primary bg-primary-light/30 text-xs font-semibold">
              <FontAwesomeIcon icon={faTooth} className="w-2.5 h-2.5" />
              <span>{selectedTooth}</span>
            </div>
            <span className="text-xs text-slate-400 font-normal">
              ({toothInfo?.nameTh || "ฟัน"})
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs font-medium text-slate-400">
              {filteredRecords.length} records
            </span>
            <button
              onClick={() => setSelectedTooth(null)}
              className="w-7 h-7 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-400 hover:text-slate-700 flex items-center justify-center transition-colors"
            >
              <FontAwesomeIcon icon={faXmark} className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-4 max-h-[580px] overflow-y-auto no-scrollbar">
        {savedSuccess && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center space-x-2 text-xs font-medium animate-fadeIn">
            <FontAwesomeIcon icon={faCircleCheck} className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{savedSuccess}</span>
          </div>
        )}

        <div className="flex flex-col gap-2">
          {isDoctorOrAdmin && !isAddingDoctorRecord && (
            <button
              onClick={() => {
                setIsAddingDoctorRecord(true);
                setIsReporting(false);
              }}
              className="w-full py-2.5 px-4 rounded-xl border border-emerald-500/40 bg-emerald-50 hover:bg-emerald-100/80 text-emerald-700 font-medium text-xs flex items-center justify-center space-x-2 transition active:scale-[0.98]"
            >
              <FontAwesomeIcon icon={faUserDoctor} className="w-3.5 h-3.5" />
              <span>+ บันทึกการรักษาใหม่ลงซี่นี้ (สำหรับทันตแพทย์)</span>
            </button>
          )}

          {!isReporting && (
            <button
              onClick={() => {
                setIsReporting(true);
                setIsAddingDoctorRecord(false);
              }}
              className="w-full py-2.5 px-4 rounded-xl border border-dashed border-primary/40 bg-primary-light/30 hover:bg-primary-light text-primary font-medium text-xs flex items-center justify-center space-x-2 transition active:scale-[0.98]"
            >
              <FontAwesomeIcon icon={faCirclePlus} className="w-3.5 h-3.5" />
              <span>+ รายงานอาการเจ็บซี่นี้ (Pre-Screening)</span>
            </button>
          )}
        </div>

        {isAddingDoctorRecord && (
          <form
            onSubmit={handleSaveDoctorRecord}
            className="p-4 bg-emerald-50/50 rounded-xl border border-emerald-200 space-y-3 animate-fadeIn"
          >
            <div className="flex items-center justify-between border-b border-emerald-100 pb-2">
              <span className="text-xs font-semibold text-emerald-900 flex items-center space-x-1.5">
                <FontAwesomeIcon icon={faStethoscope} className="w-3.5 h-3.5 text-emerald-600" />
                <span>บันทึกการรักษาทางคลินิก (ซี่ {selectedTooth})</span>
              </span>
              <button
                type="button"
                onClick={() => setIsAddingDoctorRecord(false)}
                className="text-xs text-slate-400 hover:text-slate-600"
              >
                ยกเลิก
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="text-[11px] font-medium text-slate-600 block mb-1">
                  หัตถการ / การรักษา
                </label>
                <select
                  value={treatmentTitle}
                  onChange={(e) => setTreatmentTitle(e.target.value)}
                  className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500"
                >
                  {COMMON_TREATMENTS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] font-medium text-slate-600 block mb-1">
                  การวินิจฉัย (Diagnosis)
                </label>
                <input
                  type="text"
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  placeholder="เช่น Caries, Pulpitis"
                  className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="text-[11px] font-medium text-slate-600 block mb-1">
                  หมวดการรักษา
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as TreatmentCategory)}
                  className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none"
                >
                  <option value="medical">Medical (รักษาโรค)</option>
                  <option value="cosmetic">Cosmetic (ความงาม)</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-medium text-slate-600 block mb-1">
                  สถานะการรักษา
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as TreatmentStatus)}
                  className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none"
                >
                  <option value="Done">Done (เสร็จสิ้น)</option>
                  <option value="Pending">Pending (รอติดตาม)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-[11px] font-medium text-slate-600 block mb-1">
                บันทึกก่อนการรักษา (Before Treatment)
              </label>
              <textarea
                value={beforeNote}
                onChange={(e) => setBeforeNote(e.target.value)}
                rows={2}
                className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="text-[11px] font-medium text-slate-600 block mb-1">
                บันทึกหลังการรักษา (After Treatment)
              </label>
              <textarea
                value={afterNote}
                onChange={(e) => setAfterNote(e.target.value)}
                rows={2}
                className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="text-[11px] font-medium text-slate-600 block mb-1">
                  อุปกรณ์ / ตัวยาที่ใช้
                </label>
                <input
                  type="text"
                  value={medicine}
                  onChange={(e) => setMedicine(e.target.value)}
                  className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-medium text-slate-600 block mb-1">
                  ค่าใช้จ่ายรวม (บาท)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={cost}
                    onChange={(e) => setCost(Number(e.target.value))}
                    className="w-full text-xs p-2.5 pl-8 bg-white border border-slate-200 rounded-xl focus:outline-none"
                  />
                  <FontAwesomeIcon
                    icon={faCoins}
                    className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-3"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium rounded-xl transition shadow-xs"
            >
              บันทึกข้อมูลการรักษาของแพทย์
            </button>
          </form>
        )}

        {isReporting && (
          <form
            onSubmit={handleSaveSymptom}
            className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-800 flex items-center space-x-1.5">
                <FontAwesomeIcon icon={faTriangleExclamation} className="w-3.5 h-3.5 text-amber-500" />
                <span>รายงานอาการที่พบ (ซี่ {selectedTooth})</span>
              </span>
              <button
                type="button"
                onClick={() => setIsReporting(false)}
                className="text-xs text-slate-400 hover:text-slate-600"
              >
                ยกเลิก
              </button>
            </div>

            <div>
              <div className="flex flex-wrap gap-1.5">
                {COMMON_SYMPTOMS.map((symptom) => {
                  const isChecked = selectedSymptoms.includes(symptom);
                  return (
                    <button
                      type="button"
                      key={symptom}
                      onClick={() => toggleSymptom(symptom)}
                      className={`text-[11px] px-2.5 py-1.5 rounded-xl font-normal transition-all ${
                        isChecked
                          ? "bg-primary text-white shadow-xs font-medium"
                          : "bg-white border border-slate-200 text-slate-600 hover:border-primary/50"
                      }`}
                    >
                      {symptom}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] font-medium text-slate-600 flex items-center space-x-1">
                  <FontAwesomeIcon icon={faFire} className="w-3.5 h-3.5 text-rose-500" />
                  <span>ระดับความเจ็บปวด:</span>
                </span>
                <span className="text-xs font-semibold text-primary">
                  {painScale} / 10
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={painScale}
                onChange={(e) => setPainScale(Number(e.target.value))}
                className="w-full accent-primary cursor-pointer h-2 bg-slate-200 rounded-xl appearance-none"
              />
            </div>

            <textarea
              value={reportNote}
              onChange={(e) => setReportNote(e.target.value)}
              rows={2}
              placeholder="รายละเอียดอาการเพิ่มเติม..."
              className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />

            <button
              type="submit"
              className="w-full py-2 bg-primary hover:bg-primary-dark text-white text-xs font-medium rounded-xl transition shadow-xs"
            >
              บันทึกรายงาน
            </button>
          </form>
        )}

        {currentSymptoms.length > 0 && (
          <div className="space-y-1.5">
            {currentSymptoms.map((sym) => (
              <div
                key={sym.id}
                className="p-3 bg-amber-50/80 border border-amber-200/80 rounded-xl text-xs space-y-1"
              >
                <div className="flex items-center justify-between text-amber-800 font-medium text-[11px]">
                  <span>รายงานอาการปวด</span>
                  <span>ปวดระดับ {sym.painScale}/10</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {sym.symptoms.map((s) => (
                    <span
                      key={s}
                      className="text-[10px] font-medium bg-white text-amber-900 px-2 py-0.5 rounded-lg border border-amber-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredRecords.length === 0 ? (
          <div className="py-8 text-center text-slate-400 text-xs font-normal">
            ไม่มีประวัติการรักษาในหมวดนี้
          </div>
        ) : (
          <div className="relative pl-12 space-y-4 before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-0.5 before:bg-slate-200">
            {filteredRecords.map((record) => {
              const dateParts = record.date.split(" ");
              const month = dateParts[1] || "APR";
              const day = dateParts[0] || "15";

              return (
                <div key={record.id} className="relative">
                  <div className="absolute -left-12 top-1 text-center w-8 select-none">
                    <span className="text-[10px] uppercase font-semibold text-slate-400 block tracking-wider">
                      {month}
                    </span>
                    <span className="text-sm font-semibold text-slate-700 block leading-tight">
                      {day}
                    </span>
                  </div>

                  <Link
                    href={`/records/${record.id}`}
                    className="block p-3.5 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl shadow-xs transition group hover:border-primary/40"
                  >
                    <div className="flex items-start justify-between">
                      <h4 className="text-xs font-semibold text-slate-800 group-hover:text-primary transition-colors">
                        {record.title}
                      </h4>
                      {record.status === "Done" ? (
                        <span className="text-[11px] font-medium text-emerald-600 flex items-center space-x-1">
                          <FontAwesomeIcon icon={faCheck} className="w-2.5 h-2.5 mr-0.5" />
                          <span>Done</span>
                        </span>
                      ) : (
                        <span className="text-[11px] font-medium text-amber-600 flex items-center space-x-1">
                          <FontAwesomeIcon icon={faHourglassHalf} className="w-2.5 h-2.5 mr-0.5" />
                          <span>Pending</span>
                        </span>
                      )}
                    </div>

                    <div className="mt-1.5 flex items-center space-x-1.5">
                      <span className="px-2 py-0.5 rounded-lg bg-blue-50 text-primary text-[10px] font-medium flex items-center space-x-1">
                        <span className="text-slate-400 font-normal">car</span>
                        <span>{record.diagnosis}</span>
                      </span>
                    </div>

                    <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-normal">
                      <span className="truncate max-w-[210px]">
                        {record.dentistName} • {record.clinicName}
                      </span>
                      <FontAwesomeIcon
                        icon={faFileLines}
                        className="w-3 h-3 text-slate-300 group-hover:text-primary transition-colors shrink-0"
                      />
                    </div>

                    {record.status === "Pending" && (
                      <p className="mt-1.5 text-[10px] text-slate-400 italic font-normal">
                        | Reason: Not enough time
                      </p>
                    )}
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
