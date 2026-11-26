"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTooth,
  faClock,
  faCommentMedical,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";

export const BottomNav: React.FC = () => {
  const pathname = usePathname();

  const items = [
    { href: "/", label: "พาสปอร์ตฟัน", icon: faTooth },
    { href: "/reminders", label: "นัดตรวจ", icon: faClock },
    { href: "/consult", label: "ปรึกษาหมอ", icon: faCommentMedical },
    { href: "/clinics", label: "คลินิกใกล้ฉัน", icon: faLocationDot },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 shadow-lg">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {items.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${
                isActive
                  ? "text-primary font-bold scale-105"
                  : "text-slate-500 hover:text-slate-800 font-medium"
              }`}
            >
              <div
                className={`p-1.5 rounded-xl transition-colors ${
                  isActive ? "bg-primary-light text-primary" : "text-slate-400"
                }`}
              >
                <FontAwesomeIcon icon={item.icon} className="w-4 h-4" />
              </div>
              <span className="text-[10px] mt-0.5 tracking-tight">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
