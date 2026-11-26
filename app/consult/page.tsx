"use client";

import React, { useState, useRef, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPaperPlane,
  faPaperclip,
  faPhone,
  faVideo,
  faMicrophone,
  faMicrophoneSlash,
  faVideoSlash,
  faPhoneSlash,
  faShieldHeart,
  faStar,
  faWandMagicSparkles,
} from "@fortawesome/free-solid-svg-icons";

export default function ConsultPage() {
  const {
    dentists,
    activeDentistId,
    setActiveDentistId,
    chatMessages,
    sendChatMessage,
    currentUser,
    symptomReports,
    isConsultingCallOpen,
    setIsConsultingCallOpen,
  } = useApp();

  const [inputMessage, setInputMessage] = useState("");
  const [attachPassport, setAttachPassport] = useState(true);
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeDentist =
    dentists.find((d) => d.id === activeDentistId) || dentists[0];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isConsultingCallOpen) {
      timer = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    } else {
      setCallDuration(0);
    }
    return () => clearInterval(timer);
  }, [isConsultingCallOpen]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;
    sendChatMessage(inputMessage.trim(), attachPassport);
    setInputMessage("");
  };

  const formatCallTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const painfulTeeth = Array.from(new Set(symptomReports.map((s) => s.toothNumber)));

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 pb-24">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              ปรึกษาทันตแพทย์เฉพาะทาง (Online Consult)
            </h1>
            <span className="px-2.5 py-0.5 rounded-xl text-xs font-bold bg-emerald-100 text-emerald-700 flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>แพทย์พร้อมให้บริการ</span>
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            ปรึกษาอาการเบื้องต้น วินิจฉัยก่อนไปคลินิก พร้อมส่งต่อพาสปอร์ตฟันเพื่อวางแผนการรักษา
          </p>
        </div>

        <button
          onClick={() => setIsConsultingCallOpen(true)}
          className="inline-flex items-center justify-center space-x-2 px-4 py-2.5 bg-primary hover:bg-primary-dark text-white text-xs font-bold rounded-xl shadow-sm transition active:scale-95"
        >
          <FontAwesomeIcon icon={faPhone} className="w-3.5 h-3.5 mr-1" />
          <span>โทรปรึกษาแบบเรียลไทม์ (Voice/Video)</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-card">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3 px-1">
              เลือกทันตแพทย์ผู้เชี่ยวชาญ ({dentists.length} ท่าน)
            </h2>

            <div className="space-y-2.5">
              {dentists.map((dentist) => {
                const isSelected = dentist.id === activeDentistId;
                return (
                  <button
                    key={dentist.id}
                    onClick={() => setActiveDentistId(dentist.id)}
                    className={`w-full text-left p-3 rounded-xl border transition-all ${
                      isSelected
                        ? "bg-primary-light/40 border-primary shadow-xs ring-1 ring-primary/30"
                        : "bg-slate-50/60 hover:bg-slate-100 border-slate-200"
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="relative shrink-0">
                        <img
                          src={dentist.avatar}
                          alt={dentist.name}
                          className="w-12 h-12 rounded-xl object-cover border border-white shadow-xs"
                        />
                        <span
                          className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-white ${
                            dentist.isOnline ? "bg-emerald-500" : "bg-slate-300"
                          }`}
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h3 className="text-xs font-bold text-slate-900 truncate">
                            {dentist.name}
                          </h3>
                          <div className="flex items-center space-x-1 text-amber-500 shrink-0 text-[10px] font-bold">
                            <FontAwesomeIcon icon={faStar} className="w-3 h-3 text-amber-400" />
                            <span>{dentist.rating}</span>
                          </div>
                        </div>

                        <p className="text-[11px] text-primary font-semibold truncate mt-0.5">
                          {dentist.specialty}
                        </p>

                        <p className="text-[10px] text-slate-400 truncate mt-0.5">
                          {dentist.clinic} • ประสบการณ์ {dentist.experienceYears} ปี
                        </p>

                        <div className="mt-2 flex items-center justify-between text-[10px] font-medium text-slate-500">
                          <span className="text-emerald-600 font-bold">
                            {dentist.isOnline ? "• ออนไลน์พร้อมตอบ" : "• ไม่ออนไลน์"}
                          </span>
                          <span className="text-slate-400">{dentist.priceRate}</span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-card space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-slate-800 flex items-center space-x-1.5">
                <FontAwesomeIcon icon={faWandMagicSparkles} className="w-3.5 h-3.5 text-primary mr-1" />
                <span>พาสปอร์ตฟันพร้อมแนบ</span>
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={attachPassport}
                  onChange={(e) => setAttachPassport(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-xl peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-xl after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            <p className="text-[11px] text-slate-500 leading-relaxed">
              สวิตช์นี้จะนำข้อมูลฟันที่มีอาการปวดและประวัติการแพ้ยาส่งตรงให้ทันตแพทย์โดยอัตโนมัติ
            </p>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-500">ซี่ฟันที่มีอาการปวด:</span>
                <span className="font-bold text-amber-600">
                  {painfulTeeth.length > 0 ? painfulTeeth.map((t) => `ซี่ ${t}`).join(", ") : "ไม่มี"}
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-500">ประวัติแพ้ยา:</span>
                <span className="font-bold text-rose-600 truncate max-w-[150px]">
                  {currentUser?.allergies?.join(", ") || "ไม่มีประวัติแพ้ยา"}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="bg-white rounded-xl border border-slate-200 shadow-card flex flex-col h-[650px] overflow-hidden">
            <div className="p-4 bg-slate-50/80 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img
                  src={activeDentist.avatar}
                  alt={activeDentist.name}
                  className="w-10 h-10 rounded-xl object-cover border border-white shadow-xs"
                />
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-xs font-bold text-slate-900">{activeDentist.name}</h3>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-xl flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span>Online</span>
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500">{activeDentist.specialty}</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsConsultingCallOpen(true)}
                  className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center text-primary shadow-xs transition"
                  title="เริ่มการสนทนาด้วยเสียง"
                >
                  <FontAwesomeIcon icon={faPhone} className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setIsConsultingCallOpen(true)}
                  className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center text-primary shadow-xs transition"
                  title="เริ่มวิดีโอคอล"
                >
                  <FontAwesomeIcon icon={faVideo} className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-slate-50/30">
              <div className="text-center my-2">
                <span className="text-[11px] text-slate-400 bg-slate-100 px-3 py-1 rounded-xl font-medium inline-flex items-center space-x-1">
                  <FontAwesomeIcon icon={faShieldHeart} className="w-3 h-3 text-emerald-500 mr-1" />
                  <span>การสนทนาถูกเข้ารหัสและรักษาความลับทางการแพทย์</span>
                </span>
              </div>

              {chatMessages.map((msg) => {
                const isMe = msg.sender === "patient";
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}
                  >
                    <div
                      className={`max-w-[85%] sm:max-w-[75%] rounded-xl p-3.5 text-xs shadow-xs ${
                        isMe
                          ? "bg-primary text-white"
                          : "bg-white text-slate-800 border border-slate-200"
                      }`}
                    >
                      <p className="leading-relaxed whitespace-pre-line">{msg.text}</p>

                      {msg.attachedSummary && (
                        <div
                          className={`mt-2.5 p-2.5 rounded-xl text-[11px] border ${
                            isMe
                              ? "bg-white/10 border-white/20 text-white"
                              : "bg-primary-light/40 border-primary/20 text-slate-800"
                          }`}
                        >
                          <div className="flex items-center space-x-1 font-bold mb-1">
                            <FontAwesomeIcon icon={faWandMagicSparkles} className="w-3 h-3 mr-1" />
                            <span>แนบข้อมูลพาสปอร์ตฟัน:</span>
                          </div>
                          <div>
                            ซี่ที่ปวด:{" "}
                            <strong>
                              {msg.attachedSummary.teeth.map((t) => `[${t}]`).join(", ")}
                            </strong>
                          </div>
                          <div>อาการ: {msg.attachedSummary.symptoms.join(", ")}</div>
                          {msg.attachedSummary.allergies.length > 0 && (
                            <div className="text-rose-300 font-semibold">
                              ประวัติแพ้: {msg.attachedSummary.allergies.join(", ")}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 px-1">{msg.timestamp}</span>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            <form
              onSubmit={handleSendMessage}
              className="p-3 bg-white border-t border-slate-200 flex items-center space-x-2"
            >
              <button
                type="button"
                onClick={() => setAttachPassport(!attachPassport)}
                className={`p-2.5 rounded-xl transition border ${
                  attachPassport
                    ? "bg-primary-light border-primary text-primary"
                    : "bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-600"
                }`}
                title="สลับการแนบพาสปอร์ตฟัน"
              >
                <FontAwesomeIcon icon={faPaperclip} className="w-3.5 h-3.5" />
              </button>

              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="พิมพ์ข้อความปรึกษาอาการกับทันตแพทย์..."
                className="flex-1 text-xs py-2.5 px-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />

              <button
                type="submit"
                className="p-2.5 bg-primary hover:bg-primary-dark text-white rounded-xl shadow-sm transition active:scale-95"
              >
                <FontAwesomeIcon icon={faPaperPlane} className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {isConsultingCallOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 text-white rounded-xl w-full max-w-md p-6 flex flex-col items-center text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-4 right-4">
              <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs font-mono font-bold animate-pulse">
                {formatCallTime(callDuration)}
              </span>
            </div>

            <div className="relative my-6">
              <div className="w-28 h-28 rounded-xl border-4 border-primary/40 p-1 flex items-center justify-center">
                <img
                  src={activeDentist.avatar}
                  alt={activeDentist.name}
                  className="w-full h-full rounded-xl object-cover"
                />
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-primary rounded-xl text-[10px] font-bold">
                HD Voice & Video
              </div>
            </div>

            <h3 className="text-base font-extrabold">{activeDentist.name}</h3>
            <p className="text-xs text-slate-400 mt-0.5">{activeDentist.specialty}</p>
            <p className="text-xs text-primary font-medium mt-1">PromptFun Tele-Dentistry Room</p>

            <div className="mt-6 flex items-center space-x-4">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className={`w-12 h-12 rounded-xl flex items-center justify-center transition ${
                  isMuted ? "bg-rose-600 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                <FontAwesomeIcon icon={isMuted ? faMicrophoneSlash : faMicrophone} className="w-4 h-4" />
              </button>

              <button
                onClick={() => setIsConsultingCallOpen(false)}
                className="w-14 h-14 rounded-xl bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center shadow-lg transition active:scale-95"
              >
                <FontAwesomeIcon icon={faPhoneSlash} className="w-5 h-5" />
              </button>

              <button
                onClick={() => setIsVideoOff(!isVideoOff)}
                className={`w-12 h-12 rounded-xl flex items-center justify-center transition ${
                  isVideoOff ? "bg-rose-600 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                <FontAwesomeIcon icon={isVideoOff ? faVideoSlash : faVideo} className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[11px] text-slate-500 mt-6">
              ระบบส่งภาพหน้าจอประวัติพาสปอร์ตฟันซี่ 18 ให้ทันตแพทย์บนหน้าจอตรวจแล้ว
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
