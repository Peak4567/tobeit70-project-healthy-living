"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserDoctor,
  faUserCheck,
  faUserShield,
  faRightFromBracket,
  faShieldHeart,
  faSliders,
  faUser,
} from "@fortawesome/free-solid-svg-icons";

export const Navbar: React.FC = () => {
  const { currentUser, login, logout } = useApp();
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "พาสปอร์ตฟัน" },
    { href: "/reminders", label: "นัดตรวจ 6 เดือน" },
    { href: "/consult", label: "ปรึกษาออนไลน์" },
    { href: "/clinics", label: "คลินิกใกล้ฉัน" },
  ];

  const role = currentUser ? currentUser.role : null;

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-6 sm:space-x-8">
          <Link href="/" className="flex items-center group select-none">
            <div className="flex flex-col">
              <div className="flex items-center space-x-1.5">
                <span className="font-bold text-xl sm:text-2xl tracking-tight text-slate-800 group-hover:text-primary transition-colors">
                  PROMPT<span className="text-primary font-bold">FUN</span>
                </span>
                <span className="px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider bg-slate-900 text-white rounded-md shadow-xs">
                  PASSPORT
                </span>
              </div>
              <span className="text-[10px] font-medium text-slate-400 tracking-wider uppercase hidden sm:inline -mt-0.5">
                Dental Screening & Intelligence
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center p-1 bg-slate-100/90 border border-slate-200/60 rounded-xl space-x-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? "bg-white text-primary shadow-xs"
                      : "text-slate-500 hover:text-slate-900 hover:bg-white/50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center space-x-2 sm:space-x-3">
          <Link
            href="/dashboard"
            className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition ${
              pathname === "/dashboard"
                ? "bg-primary text-white shadow-xs"
                : "bg-slate-100 hover:bg-slate-200 text-slate-700"
            }`}
          >
            <FontAwesomeIcon icon={faSliders} className="w-3 h-3 text-primary" />
            <span className="hidden sm:inline">ระบบหลังบ้าน</span>
            <span className="sm:hidden">หลังบ้าน</span>
            {role && (
              <span
                className={`text-[9px] px-1.5 py-0.2 rounded font-semibold uppercase ${
                  role === "doctor"
                    ? "bg-blue-100 text-primary"
                    : role === "admin"
                    ? "bg-purple-100 text-purple-700"
                    : "bg-emerald-100 text-emerald-700"
                }`}
              >
                {role}
              </span>
            )}
          </Link>

          {currentUser ? (
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-2 bg-slate-50 border border-slate-200/80 rounded-xl py-1 pl-1.5 pr-2.5 shadow-xs">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-7 h-7 rounded-lg object-cover ring-1 ring-slate-200"
                />
                <div className="flex flex-col text-left hidden sm:flex">
                  <span className="text-xs font-semibold text-slate-800 max-w-[120px] truncate leading-tight">
                    {currentUser.name}
                  </span>
                  <span className="text-[10px] font-normal text-slate-400">
                    {role === "doctor" ? "ทันตแพทย์" : role === "admin" ? "ผู้ดูแลระบบ" : "คนไข้"}
                  </span>
                </div>
              </div>

              <button
                onClick={logout}
                title="ออกจากระบบ"
                className="w-8 h-8 rounded-xl border border-slate-200 flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
              >
                <FontAwesomeIcon icon={faRightFromBracket} className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 bg-slate-900 hover:bg-primary text-white text-xs font-medium rounded-xl transition shadow-xs"
            >
              <FontAwesomeIcon icon={faShieldHeart} className="w-3.5 h-3.5" />
              <span>เข้าสู่ระบบ</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
