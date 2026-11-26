"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarDays,
  faCircleCheck,
  faTriangleExclamation,
  faShieldHeart,
  faDownload,
  faWandMagicSparkles,
} from "@fortawesome/free-solid-svg-icons";

export const CheckUpReminderCard: React.FC = () => {
  const { checkUpState, markCheckUpDone, currentUser } = useApp();
  const [downloadedToast, setDownloadedToast] = useState(false);

  const handleDownloadIcs = () => {
    const calendarEvent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//PromptFun//Dental Reminder//TH",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      `SUMMARY:รอบตรวจฟันประจำ 6 เดือน - PromptFun Passport`,
      `DESCRIPTION:ถึงรอบตรวจสุขภาพช่องปากและฟันประจำ 6 เดือน พร้อมใช้สิทธิ์ทันตกรรมประกันสังคม 900 บาท`,
      `DTSTART:${new Date().toISOString().replace(/-|:|\.\d\d\d/g, "")}`,
      `STATUS:CONFIRMED`,
      "BEGIN:VALARM",
      "TRIGGER:-P1D",
      "ACTION:DISPLAY",
      "DESCRIPTION:พรุ่งนี้มีนัดตรวจสุขภาพฟันประจำ 6 เดือน",
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([calendarEvent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "promptfun-dental-checkup.ics");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadedToast(true);
    setTimeout(() => setDownloadedToast(false), 3000);
  };

  const isDueSoon = checkUpState.daysRemaining <= 30;

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-elevated transition-shadow relative overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start space-x-3.5">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
              isDueSoon ? "bg-amber-100 text-amber-500" : "bg-primary-light text-primary"
            }`}
          >
            <FontAwesomeIcon icon={faCalendarDays} className="w-5 h-5" />
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                รอบการตรวจสุขภาพฟัน
              </span>
              <span
                className={`px-2 py-0.5 rounded-xl text-[11px] font-medium flex items-center space-x-1 ${
                  isDueSoon ? "bg-amber-100 text-amber-700" : "bg-emerald-50 text-emerald-600"
                }`}
              >
                {isDueSoon ? (
                  <>
                    <FontAwesomeIcon icon={faTriangleExclamation} className="w-3 h-3 mr-1" />
                    <span>ใกล้ถึงรอบ</span>
                  </>
                ) : (
                  <>
                    <FontAwesomeIcon icon={faCircleCheck} className="w-3 h-3 mr-1" />
                    <span>สุขภาพฟันตามเกณฑ์</span>
                  </>
                )}
              </span>
            </div>

            <h3 className="text-base font-bold text-slate-800 mt-1">
              อีก <span className="text-primary text-xl font-bold">{checkUpState.daysRemaining}</span> วัน ถึงรอบตรวจฟันประจำ 6 เดือน
            </h3>

            <p className="text-xs text-slate-500 mt-0.5">
              ตรวจครั้งล่าสุดเมื่อ: <span className="font-medium text-slate-700">{checkUpState.lastCheckUpDate}</span> • ครบกำหนด:{" "}
              <span className="font-medium text-slate-700">{checkUpState.nextCheckUpDate}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:self-center">
          <button
            onClick={markCheckUpDone}
            className="flex-1 sm:flex-none inline-flex items-center justify-center space-x-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium rounded-xl shadow-xs transition active:scale-95"
          >
            <FontAwesomeIcon icon={faCircleCheck} className="w-3.5 h-3.5" />
            <span>อัปเดตว่าตรวจแล้ว</span>
          </button>

          <button
            onClick={handleDownloadIcs}
            className="flex-1 sm:flex-none inline-flex items-center justify-center space-x-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-xl transition active:scale-95"
          >
            <FontAwesomeIcon icon={faDownload} className="w-3.5 h-3.5 text-slate-500" />
            <span>เพิ่มลงปฏิทิน (.ics)</span>
          </button>
        </div>
      </div>

      <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600">
            <FontAwesomeIcon icon={faShieldHeart} className="w-3 h-3" />
          </div>
          <span className="text-xs text-slate-600 font-normal">
            สิทธิ์ประกันสังคมทำฟัน (ขูดหินปูน/อุด/ถอน) คงเหลือ:{" "}
            <strong className="text-emerald-600 font-semibold">
              {currentUser?.socialSecurityBenefitRemaining || 900} บาท / ปี
            </strong>
          </span>
        </div>

        <span className="text-[11px] text-primary font-medium flex items-center space-x-1">
          <FontAwesomeIcon icon={faWandMagicSparkles} className="w-3 h-3 mr-1" />
          <span>ไม่จำเป็นต้องสำรองจ่ายที่คลินิกคู่สัญญา</span>
        </span>
      </div>

      {downloadedToast && (
        <div className="mt-2 py-1.5 px-3 bg-slate-900 text-white text-xs rounded-xl flex items-center space-x-2 animate-fadeIn">
          <FontAwesomeIcon icon={faCircleCheck} className="w-3.5 h-3.5 text-emerald-400 mr-1" />
          <span>ดาวน์โหลดไฟล์เตือนความจำ .ics เรียบร้อยแล้ว สามารถเปิดลง Google/Apple Calendar ได้ทันที</span>
        </div>
      )}
    </div>
  );
};
