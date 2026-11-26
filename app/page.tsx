"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import { DentalArchChart } from "@/components/DentalArchChart";
import { ToothDrawer } from "@/components/ToothDrawer";
import { CheckUpReminderCard } from "@/components/CheckUpReminderCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTriangleExclamation,
  faTooth,
  faShieldHeart,
  faCircleCheck,
  faClock,
} from "@fortawesome/free-solid-svg-icons";

export default function HomePage() {
  const {
    activeCategory,
    setActiveCategory,
    treatmentRecords,
    selectedTooth,
    currentUser,
    checkUpState,
  } = useApp();

  const currentCategoryRecords = treatmentRecords.filter(
    (r) => r.category === activeCategory
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 pb-24 space-y-6">
      <div className="hidden lg:grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200/90 p-4 shadow-card flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block">
              สถานะผู้ถือพาสปอร์ต
            </span>
            <h2 className="text-sm font-bold text-slate-800 truncate">
              {currentUser?.name || "ผู้รับบริการ"}
            </h2>
            <div className="flex items-center space-x-1.5 text-[11px] font-medium text-slate-500">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>บันทึกสุขภาพฟันเป็นปัจจุบัน</span>
            </div>
          </div>
          {currentUser?.avatar && (
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-12 h-12 rounded-xl object-cover ring-2 ring-primary/20 shrink-0"
            />
          )}
        </div>

        <div className="bg-white rounded-xl border border-slate-200/90 p-4 shadow-card flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block">
              สิทธิ์ทันตกรรมประกันสังคม
            </span>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-xl font-bold text-emerald-600 font-mono">
                ฿{currentUser?.socialSecurityBenefitRemaining || 900}
              </span>
              <span className="text-xs text-slate-400">/ 900 บาทปีนี้</span>
            </div>
            <p className="text-[11px] text-slate-500 flex items-center space-x-1">
              <FontAwesomeIcon icon={faShieldHeart} className="w-3 h-3 text-emerald-500 mr-1" />
              <span>ไม่ต้องสำรองจ่ายที่คลินิกคู่สัญญา</span>
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0">
            <FontAwesomeIcon icon={faCircleCheck} className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200/90 p-4 shadow-card flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block">
              รอบตรวจฟันประจำ 6 เดือน
            </span>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-xl font-bold text-primary font-mono">
                {checkUpState.daysRemaining}
              </span>
              <span className="text-xs text-slate-500 font-medium">วันคงเหลือ</span>
            </div>
            <p className="text-[11px] text-slate-400">
              ครบกำหนด: <span className="font-medium text-slate-700">{checkUpState.nextCheckUpDate}</span>
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-primary-light text-primary flex items-center justify-center shrink-0">
            <FontAwesomeIcon icon={faClock} className="w-5 h-5" />
          </div>
        </div>
      </div>

      {currentUser?.allergies && currentUser.allergies.length > 0 && (
        <div className="p-3 bg-rose-50 border border-rose-200/80 rounded-xl flex items-center justify-between text-xs text-rose-800">
          <div className="flex items-center space-x-2">
            <FontAwesomeIcon icon={faTriangleExclamation} className="w-3.5 h-3.5 text-rose-600 shrink-0" />
            <span className="font-semibold">คำเตือนทางการแพทย์:</span>
            <span>{currentUser.allergies.join(", ")}</span>
          </div>
          <span className="text-[10px] font-semibold bg-white px-2 py-0.5 rounded-md border border-rose-200">
            SAFETY ALERT
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200/90 shadow-card p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="p-1 bg-slate-100 rounded-xl flex items-center max-w-sm">
              <button
                onClick={() => setActiveCategory("medical")}
                className={`flex-1 px-4 py-2 text-xs font-medium rounded-xl transition-all ${
                  activeCategory === "medical"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                Medical Treatment
              </button>
              <button
                onClick={() => setActiveCategory("cosmetic")}
                className={`flex-1 px-4 py-2 text-xs font-medium rounded-xl transition-all ${
                  activeCategory === "cosmetic"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                Cosmetic Treatment
              </button>
            </div>

            <span className="text-xs font-semibold text-slate-800">
              {currentCategoryRecords.length > 0 ? "20" : "0"} total record
            </span>
          </div>

          <div className="flex items-center justify-center space-x-6 text-[11px] text-slate-500 font-medium py-1">
            <div className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-primary" />
              <span>Has treatment before</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-amber-400" />
              <span>Recomended to be treated</span>
            </div>
          </div>

          <div className="relative py-2">
            <DentalArchChart />
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
            <span>คลิกที่ซี่ฟันเพื่อเปิดดูประวัติและบันทึกรายงานอาการ</span>
            <span className="font-mono text-slate-300">FDI Two-Digit Standard</span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          {selectedTooth ? (
            <ToothDrawer />
          ) : (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center space-y-2.5 shadow-card">
              <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center text-primary mx-auto">
                <FontAwesomeIcon icon={faTooth} className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-semibold text-slate-800">
                เลือกซี่ฟันบนแผนผังเพื่อดูประวัติ
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">
                คลิกซี่ฟันใดก็ได้บนแผนผังด้านซ้ายเพื่อดูรายละเอียดประวัติการรักษา ยาที่ใช้ และบันทึกรายงานอาการปวด
              </p>
            </div>
          )}

          <CheckUpReminderCard />
        </div>
      </div>
    </div>
  );
}
