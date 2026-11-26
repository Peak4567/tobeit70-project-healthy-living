"use client";

import React from "react";
import Link from "next/link";
import { CheckUpReminderCard } from "@/components/CheckUpReminderCard";
import { useApp } from "@/context/AppContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleCheck,
  faShieldHeart,
  faArrowRight,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";

export default function RemindersPage() {
  const { currentUser } = useApp();

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 pb-24 space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">
          การนัดตรวจฟัน & สิทธิประโยชน์ (Check-up Reminders)
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          ระบบแจ้งเตือนการตรวจสุขภาพช่องปากทุก 6 เดือน พร้อมตรวจสอบสิทธิ์ทันตกรรมประกันสังคม
        </p>
      </div>

      <CheckUpReminderCard />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-3">
          <div className="flex items-center space-x-2 text-primary font-semibold text-xs uppercase tracking-wider">
            <FontAwesomeIcon icon={faShieldHeart} className="w-3.5 h-3.5 mr-1" />
            <span>สิทธิ์ทันตกรรมประกันสังคม</span>
          </div>

          <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-600 block">ยอดคงเหลือประจำปี:</span>
              <span className="text-2xl font-bold text-emerald-600 font-mono">
                ฿{currentUser?.socialSecurityBenefitRemaining || 900}
              </span>
              <span className="text-[11px] text-slate-500 block mt-0.5">จากสิทธิ์เต็ม 900 บาท/ปี</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
              <FontAwesomeIcon icon={faCircleCheck} className="w-6 h-6" />
            </div>
          </div>

          <div className="space-y-2 text-xs text-slate-600">
            <p className="font-semibold text-slate-800">รายการที่ครอบคลุมโดยไม่ต้องสำรองจ่าย:</p>
            <ul className="space-y-1 pl-4 list-disc text-slate-500 text-[11px]">
              <li>ขูดหินปูนทั้งปาก (Scaling)</li>
              <li>อุดฟันด้วยวัสดุเรซินหรืออมัลกัม (Tooth Filling)</li>
              <li>ถอนฟันธรรมดา (Tooth Extraction)</li>
              <li>ผ่าฟันคุด / ผ่าตัดเนื้อเยื่อในช่องปาก (Wisdom Tooth Surgery)</li>
            </ul>
          </div>

          <Link
            href="/clinics"
            className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-medium rounded-xl flex items-center justify-center space-x-1.5 transition"
          >
            <span>ค้นหาคลินิกคู่สัญญาประกันสังคม</span>
            <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3 text-slate-500 ml-1" />
          </Link>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-3">
          <div className="flex items-center space-x-2 text-primary font-semibold text-xs uppercase tracking-wider">
            <FontAwesomeIcon icon={faHandshake} className="w-3.5 h-3.5 mr-1" />
            <span>ทำไมต้องตรวจสุขภาพฟันทุก 6 เดือน?</span>
          </div>

          <div className="space-y-3 text-xs text-slate-600">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <h4 className="font-semibold text-slate-800 mb-0.5">1. ยับยั้งฟันผุก่อนถึงโพรงประสาท</h4>
              <p className="text-[11px] text-slate-500">
                รอยผุระยะแรกสามารถรักษาได้ด้วยการอุดง่ายๆ ไม่ต้องรักษารากฟันหรือครอบฟันที่มีราคาสูง
              </p>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <h4 className="font-semibold text-slate-800 mb-0.5">2. ป้องกันโรคเหงือกอักเสบและกระดูกละลาย</h4>
              <p className="text-[11px] text-slate-500">
                คราบหินปูนสะสมก่อให้เกิดเหงือกร่นและฟันโยก การขูดหินปูนทุก 6 เดือนช่วยรักษากระดูกเบ้าฟัน
              </p>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <h4 className="font-semibold text-slate-800 mb-0.5">3. สแกนคัดกรองรอยโรคมะเร็งช่องปาก</h4>
              <p className="text-[11px] text-slate-500">
                ทันตแพทย์จะตรวจเยื่อบุช่องปาก ลิ้น และต่อมน้ำลายเพื่อความปลอดภัยสูงสุดของคุณ
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
