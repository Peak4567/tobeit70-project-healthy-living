"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarDays,
  faCircleCheck,
  faTriangleExclamation,
  faShieldHeart,
  faDownload,
  faWandMagicSparkles,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

interface CheckUpReminderCardProps {
  featured?: boolean;
}

export const CheckUpReminderCard: React.FC<CheckUpReminderCardProps> = ({
  featured = false,
}) => {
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
  const cycleProgress = Math.min(
    100,
    Math.max(4, Math.round(((180 - checkUpState.daysRemaining) / 180) * 100))
  );

  return (
    <section
      aria-label="รอบการตรวจสุขภาพฟันและสิทธิ์ประกันสังคม"
      className={`rounded-xl relative overflow-hidden transition-shadow ${
        featured
          ? "bg-gradient-to-br from-white via-white to-primary-light/40 border border-primary/25 shadow-elevated"
          : "bg-white border border-slate-200/80 shadow-card hover:shadow-elevated"
      }`}
    >
      {featured && (
        <div
          className={`h-1.5 w-full ${
            isDueSoon
              ? "bg-gradient-to-r from-amber-500 via-primary to-emerald-500"
              : "bg-gradient-to-r from-primary via-blue-500 to-emerald-500"
          }`}
        />
      )}

      <div className={featured ? "p-5 sm:p-6" : "p-5"}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-5">
          <div className="flex items-start space-x-3.5 sm:space-x-4 flex-1 min-w-0">
            <div
              className={`${
                featured ? "w-12 h-12 sm:w-14 sm:h-14" : "w-12 h-12"
              } rounded-xl flex items-center justify-center shrink-0 ${
                isDueSoon
                  ? "bg-amber-100 text-amber-500 ring-4 ring-amber-50"
                  : "bg-primary-light text-primary ring-4 ring-primary-light/50"
              }`}
            >
              <FontAwesomeIcon
                icon={faCalendarDays}
                className={featured ? "w-6 h-6" : "w-5 h-5"}
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  รอบการตรวจสุขภาพฟัน
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-xl text-[11px] font-semibold inline-flex items-center ${
                    isDueSoon
                      ? "bg-amber-100 text-amber-700 border border-amber-200/80"
                      : "bg-emerald-50 text-emerald-600 border border-emerald-200/70"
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
                {featured && currentUser && (
                  <span className="hidden sm:inline-flex items-center space-x-1.5 text-[11px] text-slate-500 bg-slate-100/90 px-2.5 py-0.5 rounded-xl">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span className="truncate max-w-[180px]">{currentUser.name}</span>
                  </span>
                )}
              </div>

              <h2
                className={`font-bold text-slate-800 mt-1.5 leading-snug ${
                  featured ? "text-lg sm:text-2xl" : "text-base"
                }`}
              >
                อีก{" "}
                <span
                  className={`font-bold ${
                    isDueSoon ? "text-amber-600" : "text-primary"
                  } ${featured ? "text-2xl sm:text-3xl" : "text-xl"}`}
                >
                  {checkUpState.daysRemaining}
                </span>{" "}
                วัน ถึงรอบตรวจฟันประจำ 6 เดือน
              </h2>

              <p className={`${featured ? "text-xs sm:text-sm" : "text-xs"} text-slate-500 mt-1`}>
                ตรวจครั้งล่าสุดเมื่อ:{" "}
                <span className="font-semibold text-slate-700">
                  {checkUpState.lastCheckUpDate}
                </span>{" "}
                • ครบกำหนด:{" "}
                <span className="font-semibold text-slate-700">
                  {checkUpState.nextCheckUpDate}
                </span>
              </p>

              {featured && (
                <div className="mt-3 max-w-md">
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isDueSoon
                          ? "bg-gradient-to-r from-amber-400 to-amber-500"
                          : "bg-gradient-to-r from-primary to-emerald-500"
                      }`}
                      style={{ width: `${cycleProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 lg:self-center shrink-0">
            <button
              onClick={markCheckUpDone}
              className={`flex-1 sm:flex-none inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-sm transition active:scale-95 ${
                featured ? "px-5 py-2.5 text-xs sm:text-sm" : "px-4 py-2 text-xs"
              }`}
            >
              <FontAwesomeIcon icon={faCircleCheck} className="w-4 h-4" />
              <span>อัปเดตว่าตรวจแล้ว</span>
            </button>

            <button
              onClick={handleDownloadIcs}
              className={`flex-1 sm:flex-none inline-flex items-center justify-center space-x-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-medium rounded-xl shadow-sm transition active:scale-95 ${
                featured ? "px-4 py-2.5 text-xs sm:text-sm" : "px-3.5 py-2 text-xs"
              }`}
            >
              <FontAwesomeIcon icon={faDownload} className="w-3.5 h-3.5 text-slate-500" />
              <span>เพิ่มลงปฏิทิน (.ics)</span>
            </button>
          </div>
        </div>

        <div
          className={`flex flex-wrap items-center justify-between gap-2.5 ${
            featured
              ? "mt-5 px-4 py-3 bg-emerald-50/80 border border-emerald-200/80 rounded-xl"
              : "mt-4 pt-3.5 border-t border-slate-100"
          }`}
        >
          <div className="flex items-center space-x-2.5">
            <div className="w-7 h-7 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
              <FontAwesomeIcon icon={faShieldHeart} className="w-3.5 h-3.5" />
            </div>
            <span className={`${featured ? "text-xs sm:text-sm" : "text-xs"} text-slate-700 font-normal`}>
              สิทธิ์ประกันสังคมทำฟัน (ขูดหินปูน/อุด/ถอน) คงเหลือ:{" "}
              <strong className="text-emerald-700 font-bold">
                {currentUser?.socialSecurityBenefitRemaining || 900} บาท / ปี
              </strong>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px] sm:text-xs text-primary font-medium flex items-center space-x-1">
              <FontAwesomeIcon icon={faWandMagicSparkles} className="w-3 h-3 mr-1" />
              <span>ไม่จำเป็นต้องสำรองจ่ายที่คลินิกคู่สัญญา</span>
            </span>

            {featured && (
              <Link
                href="/clinics"
                className="hidden sm:inline-flex items-center space-x-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800 bg-white px-3 py-1 rounded-lg border border-emerald-200 hover:bg-emerald-50 transition"
              >
                <span>ดูคลินิกคู่สัญญา</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
              </Link>
            )}
          </div>
        </div>

        {downloadedToast && (
          <div className="mt-3 py-2 px-3.5 bg-slate-900 text-white text-xs rounded-xl flex items-center space-x-2 animate-fadeIn">
            <FontAwesomeIcon icon={faCircleCheck} className="w-3.5 h-3.5 text-emerald-400 mr-1" />
            <span>ดาวน์โหลดไฟล์เตือนความจำ .ics เรียบร้อยแล้ว สามารถเปิดลง Google/Apple Calendar ได้ทันที</span>
          </div>
        )}
      </div>
    </section>
  );
};
