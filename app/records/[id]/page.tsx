"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faTooth,
  faHourglassHalf,
  faCheck,
  faToolbox,
  faCircleCheck,
} from "@fortawesome/free-solid-svg-icons";

export default function RecordDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { treatmentRecords, updateRecordStatus } = useApp();
  const [toastMessage, setToastMessage] = useState("");

  const recordId = params.id as string;
  const record = treatmentRecords.find((r) => r.id === recordId);

  if (!record) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <h2 className="text-base font-semibold text-slate-800">ไม่พบประวัติการรักษา</h2>
        <Link
          href="/"
          className="mt-4 inline-flex items-center space-x-1 px-4 py-2 bg-primary text-white text-xs font-medium rounded-xl"
        >
          <span>กลับหน้าหลัก</span>
        </Link>
      </div>
    );
  }

  const toggleStatus = () => {
    const nextStatus = record.status === "Done" ? "Pending" : "Done";
    updateRecordStatus(record.id, nextStatus);
    setToastMessage(`เปลี่ยนสถานะเป็น ${nextStatus} แล้ว`);
    setTimeout(() => setToastMessage(""), 2000);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 pb-24">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => router.back()}
          className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition"
        >
          <FontAwesomeIcon icon={faChevronLeft} className="w-3.5 h-3.5" />
        </button>

        <h1 className="text-sm font-semibold text-slate-800 tracking-tight">
          Medical Record Detail
        </h1>

        <button
          onClick={toggleStatus}
          className="text-[11px] font-medium text-primary hover:underline"
        >
          {record.status === "Done" ? "Edit" : "Complete"}
        </button>
      </div>

      {toastMessage && (
        <div className="mb-3 p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-medium flex items-center space-x-1.5 animate-fadeIn">
          <FontAwesomeIcon icon={faCircleCheck} className="w-3.5 h-3.5 text-emerald-600 mr-1" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="bg-white rounded-xl border border-slate-200/90 shadow-card p-5 space-y-6">
        <div className="space-y-2 border-b border-slate-100 pb-4">
          <div className="flex items-start justify-between">
            <h2 className="text-base font-semibold text-slate-800">
              {record.title}
            </h2>
            {record.status === "Done" ? (
              <span className="text-xs font-medium text-emerald-600 flex items-center space-x-1">
                <FontAwesomeIcon icon={faCheck} className="w-3 h-3 mr-1" />
                <span>Done</span>
              </span>
            ) : (
              <span className="text-xs font-medium text-amber-600 flex items-center space-x-1">
                <FontAwesomeIcon icon={faHourglassHalf} className="w-3 h-3 mr-1" />
                <span>Pending</span>
              </span>
            )}
          </div>

          <div className="flex items-center space-x-2 text-xs">
            <div className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-lg border border-primary/30 text-primary bg-primary-light/30 font-medium text-[11px]">
              <FontAwesomeIcon icon={faTooth} className="w-2.5 h-2.5 mr-0.5" />
              <span>{record.toothNumber}</span>
              <span className="font-normal">{record.toothName.split("[")[0]}</span>
            </div>
            <span className="text-slate-300">•</span>
            <div className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-lg bg-blue-50 text-primary font-medium text-[11px]">
              <span className="text-slate-400 font-normal">car</span>
              <span>{record.diagnosis}</span>
            </div>
          </div>
        </div>

        <div className="space-y-2.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-400 font-normal">Date & time</span>
            <span className="font-medium text-slate-700">{record.date}, {record.time}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400 font-normal">Clinic name</span>
            <span className="font-medium text-slate-700">{record.clinicName}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400 font-normal">Dentist</span>
            <span className="font-medium text-slate-700">{record.dentistName}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400 font-normal">Reservation ID</span>
            <span className="font-medium text-primary font-mono">{record.reservationId}</span>
          </div>
        </div>

        <div className="space-y-3 pt-1 border-t border-slate-100">
          <h3 className="text-xs font-semibold text-slate-800">Notes</h3>

          <div className="space-y-3 pl-2">
            <div className="space-y-1.5">
              <div className="flex items-center space-x-2 text-xs text-slate-700 font-medium">
                <span className="w-2 h-2 rounded-full bg-slate-400 shrink-0" />
                <span>Before treatment</span>
              </div>
              <div className="bg-slate-50/90 rounded-xl p-3 text-xs text-slate-600 leading-relaxed font-normal">
                {record.beforeTreatmentNote}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center space-x-2 text-xs text-slate-700 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                <span>After treatment</span>
              </div>
              <div className="bg-slate-50/90 rounded-xl p-3 text-xs text-slate-600 leading-relaxed font-normal">
                {record.afterTreatmentNote}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3 pt-1 border-t border-slate-100">
          <h3 className="text-xs font-semibold text-slate-800">Component used & Medicine</h3>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-700 flex items-center space-x-1.5">
                <FontAwesomeIcon icon={faToolbox} className="w-3 h-3 text-slate-400 mr-1" />
                <span>Component used</span>
              </span>
              <span className="font-semibold text-slate-800">
                Total: ${record.totalCost.toFixed(2)}
              </span>
            </div>

            <div className="bg-slate-50/70 rounded-xl p-3 space-y-1.5 divide-y divide-slate-100">
              {record.componentsAndMedicine.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs pt-1.5 first:pt-0">
                  <span className="text-slate-600">
                    {item.quantity} {item.name}
                  </span>
                  <span className="font-medium text-slate-800">
                    {item.cost === 0 ? "Free" : `$${item.cost.toFixed(2)}`}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
