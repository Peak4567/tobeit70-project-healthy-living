"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { Clinic } from "@/lib/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faLocationDot,
  faStar,
  faClock,
  faPhone,
  faLocationArrow,
  faCalendarDays,
  faCircleCheck,
  faWandMagicSparkles,
  faShieldHeart,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

const FILTER_TAGS = [
  "ทั้งหมด",
  "ขูดหินปูน",
  "อุดฟันเรซิน",
  "ผ่าฟันคุด",
  "รักษารากฟัน",
  "จัดฟันใส",
  "วีเนียร์เซรามิก",
  "สิทธิ์ประกันสังคม",
];

export default function ClinicsPage() {
  const { clinics, addReservation, currentUser, symptomReports } = useApp();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState("ทั้งหมด");
  const [userLocationState, setUserLocationState] = useState<string | null>(null);
  const [isLocating, setIsLocating] = useState(false);

  const [bookingClinic, setBookingClinic] = useState<Clinic | null>(null);
  const [bookingService, setBookingService] = useState("ตรวจฟัน & อุดฟันเรซิน (Tooth Filling)");
  const [bookingDate, setBookingDate] = useState("2024-11-28");
  const [bookingTime, setBookingTime] = useState("14:00 น.");
  const [attachPassportInBooking, setAttachPassportInBooking] = useState(true);
  const [bookingSuccessId, setBookingSuccessId] = useState<string | null>(null);

  const handleUseMyLocation = () => {
    setIsLocating(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        () => {
          setUserLocationState("พิกัดปัจจุบัน: สยามสแควร์ - ปทุมวัน (เรียงตามระยะทาง)");
          setIsLocating(false);
        },
        () => {
          setUserLocationState("พิกัดจำลอง: กรุงเทพฯ ชั้นใน (เรียงตามระยะทาง)");
          setIsLocating(false);
        },
        { timeout: 5000 }
      );
    } else {
      setUserLocationState("พิกัดจำลอง: กรุงเทพฯ ชั้นใน");
      setIsLocating(false);
    }
  };

  const filteredClinics = clinics.filter((clinic) => {
    const matchesSearch =
      clinic.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      clinic.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      clinic.services.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesTag =
      selectedTag === "ทั้งหมด" ||
      clinic.services.some((s) => s.includes(selectedTag));

    return matchesSearch && matchesTag;
  });

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingClinic) return;

    const painfulTeeth = Array.from(new Set(symptomReports.map((s) => s.toothNumber)));

    const reservationId = addReservation({
      clinicId: bookingClinic.id,
      clinicName: bookingClinic.name,
      service: bookingService,
      date: bookingDate,
      time: bookingTime,
      patientName: currentUser?.name || "คนไข้ PromptFun",
      status: "Pending",
      attachedPassport: attachPassportInBooking,
      reportedTeeth: painfulTeeth,
    });

    setBookingSuccessId(reservationId);
    setTimeout(() => {
      setBookingClinic(null);
      setBookingSuccessId(null);
    }, 2800);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 pb-24">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            ค้นหาคลินิกทันตกรรมใกล้ฉัน (Clinic Near Me)
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            ค้นหาคลินิกมาตรฐาน ตรวจสอบสิทธิ์ประกันสังคม และส่งต่อประวัติฟันเพื่อนัดหมายล่วงหน้า
          </p>
        </div>

        <button
          onClick={handleUseMyLocation}
          disabled={isLocating}
          className="inline-flex items-center justify-center space-x-2 px-4 py-2.5 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-bold rounded-xl shadow-xs transition active:scale-95 shrink-0"
        >
          <FontAwesomeIcon icon={faLocationDot} className="w-3.5 h-3.5 text-primary mr-1" />
          <span>{isLocating ? "กำลังค้นหาพิกัด..." : "ใช้ตำแหน่งของฉัน"}</span>
        </button>
      </div>

      {userLocationState && (
        <div className="mb-4 p-3 bg-primary-light/40 border border-primary/20 text-primary-dark rounded-xl flex items-center space-x-2 text-xs font-semibold animate-fadeIn">
          <FontAwesomeIcon icon={faCircleCheck} className="w-4 h-4 text-primary shrink-0 mr-1" />
          <span>{userLocationState}</span>
        </div>
      )}

      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-card mb-6 space-y-3">
        <div className="relative">
          <FontAwesomeIcon icon={faMagnifyingGlass} className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="ค้นหาตามชื่อคลินิก, ย่าน (เช่น สยาม, อโศก), หรือบริการ (เช่น ขูดหินปูน, อุดฟัน)..."
            className="w-full text-xs pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>

        <div className="flex items-center space-x-1.5 overflow-x-auto no-scrollbar py-1">
          {FILTER_TAGS.map((tag) => {
            const isSelected = selectedTag === tag;
            return (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`text-xs px-3.5 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
                  isSelected
                    ? "bg-primary text-white shadow-xs"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredClinics.map((clinic) => (
          <div
            key={clinic.id}
            className="bg-white rounded-xl border border-slate-200/90 shadow-card hover:shadow-elevated transition-shadow p-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="px-2.5 py-0.5 rounded-xl text-[10px] font-extrabold bg-primary-light text-primary flex items-center space-x-1">
                      <FontAwesomeIcon icon={faLocationDot} className="w-2.5 h-2.5 mr-1" />
                      <span>{clinic.distance}</span>
                    </span>
                    <div className="flex items-center space-x-1 text-amber-500 text-xs font-bold">
                      <FontAwesomeIcon icon={faStar} className="w-3 h-3 text-amber-400" />
                      <span>{clinic.rating}</span>
                      <span className="text-slate-400 text-[10px] font-normal">
                        ({clinic.reviewCount})
                      </span>
                    </div>
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900 mt-2 leading-snug">
                    {clinic.name}
                  </h3>

                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {clinic.address}
                  </p>
                </div>

                <img
                  src={clinic.image}
                  alt={clinic.name}
                  className="w-20 h-20 rounded-xl object-cover shrink-0 border border-slate-100 shadow-xs"
                />
              </div>

              <div className="mt-3 flex flex-wrap gap-1">
                {clinic.services.map((service) => (
                  <span
                    key={service}
                    className="text-[10px] font-semibold bg-slate-50 border border-slate-200 text-slate-600 px-2 py-0.5 rounded-lg"
                  >
                    {service}
                  </span>
                ))}
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span className="flex items-center space-x-1 font-medium">
                  <FontAwesomeIcon icon={faClock} className="w-3 h-3 text-slate-400 mr-1" />
                  <span>{clinic.hours}</span>
                </span>
                <a
                  href={`tel:${clinic.phone}`}
                  className="flex items-center space-x-1 font-bold text-primary hover:underline"
                >
                  <FontAwesomeIcon icon={faPhone} className="w-2.5 h-2.5 mr-1" />
                  <span>{clinic.phone}</span>
                </a>
              </div>
            </div>

            <div className="mt-4 pt-3 flex items-center space-x-2">
              <a
                href={clinic.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center space-x-1.5 py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition"
              >
                <FontAwesomeIcon icon={faLocationArrow} className="w-3 h-3 text-slate-500 mr-1" />
                <span>นำทาง</span>
              </a>

              <button
                onClick={() => setBookingClinic(clinic)}
                className="flex-1 inline-flex items-center justify-center space-x-1.5 py-2.5 px-3 bg-primary hover:bg-primary-dark text-white text-xs font-bold rounded-xl shadow-sm transition active:scale-95"
              >
                <FontAwesomeIcon icon={faCalendarDays} className="w-3 h-3 mr-1" />
                <span>จองคิวออนไลน์</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {bookingClinic && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-lg p-6 shadow-2xl relative border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-[11px] font-bold text-primary uppercase tracking-wider block">
                  นัดหมายทันตกรรม
                </span>
                <h3 className="text-lg font-black text-slate-900 leading-snug">
                  {bookingClinic.name}
                </h3>
              </div>
              <button
                onClick={() => setBookingClinic(null)}
                className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500"
              >
                <FontAwesomeIcon icon={faXmark} className="w-4 h-4" />
              </button>
            </div>

            {bookingSuccessId ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-14 h-14 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <FontAwesomeIcon icon={faCircleCheck} className="w-7 h-7" />
                </div>
                <h4 className="text-base font-extrabold text-slate-900">
                  ส่งคำขอจองคิวสำเร็จแล้ว!
                </h4>
                <p className="text-xs text-slate-600">
                  รหัสการจอง: <strong className="font-mono text-primary">#{bookingSuccessId}</strong>
                </p>
                <p className="text-[11px] text-slate-500">
                  ระบบได้ส่งข้อมูลพาสปอร์ตฟันและประวัติอาการของคุณไปยังคลินิกเรียบร้อยแล้ว
                </p>
              </div>
            ) : (
              <form onSubmit={handleConfirmBooking} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    บริการที่ต้องการรักษา:
                  </label>
                  <select
                    value={bookingService}
                    onChange={(e) => setBookingService(e.target.value)}
                    className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="ตรวจฟัน & อุดฟันเรซิน (Tooth Filling)">
                      ตรวจฟัน & อุดฟันเรซิน (Tooth Filling)
                    </option>
                    <option value="ขูดหินปูน & ขัดฟัน (Scaling & Polishing)">
                      ขูดหินปูน & ขัดฟัน (Scaling & Polishing)
                    </option>
                    <option value="ผ่าฟันคุด / ถอนฟัน (Wisdom Tooth Surgery)">
                      ผ่าฟันคุด / ถอนฟัน (Wisdom Tooth Surgery)
                    </option>
                    <option value="ปรึกษาจัดฟัน / จัดฟันใส (Orthodontic Consult)">
                      ปรึกษาจัดฟัน / จัดฟันใส (Orthodontic Consult)
                    </option>
                    <option value="ฟอกสีฟันระบบ Zoom (Teeth Whitening)">
                      ฟอกสีฟันระบบ Zoom (Teeth Whitening)
                    </option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      วันที่ต้องการ:
                    </label>
                    <input
                      type="date"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      ช่วงเวลา:
                    </label>
                    <select
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                    >
                      <option value="10:30 น.">10:30 น.</option>
                      <option value="11:30 น.">11:30 น.</option>
                      <option value="14:00 น.">14:00 น.</option>
                      <option value="15:30 น.">15:30 น.</option>
                      <option value="17:00 น.">17:00 น.</option>
                      <option value="18:30 น.">18:30 น.</option>
                    </select>
                  </div>
                </div>

                <div className="p-3.5 bg-primary-light/40 border border-primary/20 rounded-xl flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-slate-800 flex items-center space-x-1">
                      <FontAwesomeIcon icon={faWandMagicSparkles} className="w-3.5 h-3.5 text-primary mr-1" />
                      <span>แนบข้อมูลพาสปอร์ตฟัน</span>
                    </span>
                    <p className="text-[10px] text-slate-500">
                      ส่งประวัติฟันผุและซี่ที่ปวดเพื่อให้ทันตแพทย์เตรียมอุปกรณ์ล่วงหน้า
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={attachPassportInBooking}
                    onChange={(e) => setAttachPassportInBooking(e.target.checked)}
                    className="w-4 h-4 accent-primary rounded-md cursor-pointer"
                  />
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center space-x-2 text-xs text-slate-600">
                  <FontAwesomeIcon icon={faShieldHeart} className="w-4 h-4 text-emerald-600 shrink-0 mr-1" />
                  <span>สามารถใช้สิทธิ์ประกันสังคม 900 บาท โดยไม่ต้องสำรองจ่าย</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-primary hover:bg-primary-dark text-white text-xs font-extrabold rounded-xl shadow-md transition active:scale-95"
                >
                  ยืนยันการจองคิว
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
