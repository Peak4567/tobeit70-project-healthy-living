"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { TEETH_DATA } from "@/lib/mockData";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheck,
  faHourglassHalf,
  faTriangleExclamation,
  faTooth,
} from "@fortawesome/free-solid-svg-icons";

interface AnatomicalTooth {
  id: number;
  fdi: number;
  cx: number;
  cy: number;
  labelX: number;
  labelY: number;
  type: "molar" | "premolar" | "canine" | "incisor";
  rotation: number;
  scale?: number;
}

const UPPER_TEETH: AnatomicalTooth[] = [
  { id: 18, fdi: 18, cx: 125, cy: 300, labelX: 88, labelY: 304, type: "molar", rotation: -12, scale: 1.05 },
  { id: 17, fdi: 17, cx: 133, cy: 256, labelX: 95, labelY: 260, type: "molar", rotation: -10, scale: 1.08 },
  { id: 16, fdi: 16, cx: 146, cy: 210, labelX: 104, labelY: 213, type: "molar", rotation: -8, scale: 1.15 },
  { id: 15, fdi: 15, cx: 165, cy: 168, labelX: 122, labelY: 166, type: "premolar", rotation: -6, scale: 0.95 },
  { id: 14, fdi: 14, cx: 188, cy: 132, labelX: 148, labelY: 124, type: "premolar", rotation: -2, scale: 0.95 },
  { id: 13, fdi: 13, cx: 218, cy: 105, labelX: 188, labelY: 90, type: "canine", rotation: 5, scale: 0.98 },
  { id: 12, fdi: 12, cx: 254, cy: 88, labelX: 236, labelY: 64, type: "incisor", rotation: 10, scale: 0.92 },
  { id: 11, fdi: 11, cx: 292, cy: 82, labelX: 286, labelY: 56, type: "incisor", rotation: 4, scale: 1.05 },

  { id: 21, fdi: 21, cx: 332, cy: 82, labelX: 338, labelY: 56, type: "incisor", rotation: -4, scale: 1.05 },
  { id: 22, fdi: 22, cx: 370, cy: 88, labelX: 388, labelY: 64, type: "incisor", rotation: -10, scale: 0.92 },
  { id: 23, fdi: 23, cx: 406, cy: 105, labelX: 436, labelY: 90, type: "canine", rotation: -5, scale: 0.98 },
  { id: 24, fdi: 24, cx: 436, cy: 132, labelX: 476, labelY: 124, type: "premolar", rotation: 2, scale: 0.95 },
  { id: 25, fdi: 25, cx: 459, cy: 168, labelX: 502, labelY: 166, type: "premolar", rotation: 6, scale: 0.95 },
  { id: 26, fdi: 26, cx: 478, cy: 210, labelX: 520, labelY: 213, type: "molar", rotation: 8, scale: 1.15 },
  { id: 27, fdi: 27, cx: 491, cy: 256, labelX: 529, labelY: 260, type: "molar", rotation: 10, scale: 1.08 },
  { id: 28, fdi: 28, cx: 499, cy: 300, labelX: 536, labelY: 304, type: "molar", rotation: 12, scale: 1.05 },
];

const LOWER_TEETH: AnatomicalTooth[] = [
  { id: 48, fdi: 48, cx: 125, cy: 385, labelX: 88, labelY: 388, type: "molar", rotation: 12, scale: 1.05 },
  { id: 47, fdi: 47, cx: 133, cy: 429, labelX: 95, labelY: 432, type: "molar", rotation: 10, scale: 1.08 },
  { id: 46, fdi: 46, cx: 146, cy: 475, labelX: 104, labelY: 478, type: "molar", rotation: 8, scale: 1.15 },
  { id: 45, fdi: 45, cx: 165, cy: 517, labelX: 122, labelY: 522, type: "premolar", rotation: 6, scale: 0.95 },
  { id: 44, fdi: 44, cx: 188, cy: 553, labelX: 148, labelY: 564, type: "premolar", rotation: 2, scale: 0.95 },
  { id: 43, fdi: 43, cx: 218, cy: 580, labelX: 188, labelY: 598, type: "canine", rotation: -5, scale: 0.98 },
  { id: 42, fdi: 42, cx: 254, cy: 597, labelX: 236, labelY: 624, type: "incisor", rotation: -10, scale: 0.92 },
  { id: 41, fdi: 41, cx: 292, cy: 603, labelX: 286, labelY: 632, type: "incisor", rotation: -4, scale: 0.95 },

  { id: 31, fdi: 31, cx: 332, cy: 603, labelX: 338, labelY: 632, type: "incisor", rotation: 4, scale: 0.95 },
  { id: 32, fdi: 32, cx: 370, cy: 597, labelX: 388, labelY: 624, type: "incisor", rotation: 10, scale: 0.92 },
  { id: 33, fdi: 33, cx: 406, cy: 580, labelX: 436, labelY: 598, type: "canine", rotation: 5, scale: 0.98 },
  { id: 34, fdi: 34, cx: 436, cy: 553, labelX: 476, labelY: 564, type: "premolar", rotation: -2, scale: 0.95 },
  { id: 35, fdi: 35, cx: 459, cy: 517, labelX: 502, labelY: 522, type: "premolar", rotation: -6, scale: 0.95 },
  { id: 36, fdi: 36, cx: 478, cy: 475, labelX: 520, labelY: 478, type: "molar", rotation: -8, scale: 1.15 },
  { id: 37, fdi: 37, cx: 491, cy: 429, labelX: 529, labelY: 432, type: "molar", rotation: -10, scale: 1.08 },
  { id: 38, fdi: 38, cx: 499, cy: 385, labelX: 536, labelY: 388, type: "molar", rotation: -12, scale: 1.05 },
];

export const DentalArchChart: React.FC = () => {
  const { selectedTooth, setSelectedTooth, getToothStatus } = useApp();
  const [hoveredToothId, setHoveredToothId] = useState<number | null>(null);

  const hoveredInfo = hoveredToothId ? TEETH_DATA.find((t) => t.id === hoveredToothId) : null;
  const hoveredStatus = hoveredToothId ? getToothStatus(hoveredToothId) : null;

  const renderTooth = (tooth: AnatomicalTooth) => {
    const isSelected = selectedTooth === tooth.id;
    const isHovered = hoveredToothId === tooth.id;
    const { hasTreatment, hasRecommendation } = getToothStatus(tooth.id);

    let fillColor = "#FFFFFF";
    let strokeColor = "#CBD5E1";
    let fissureColor = "#94A3B8";
    let strokeWidth = 1.6;

    if (hasTreatment) {
      fillColor = "#8EA9FF";
      strokeColor = "#4B6BFB";
      fissureColor = "#2A45C4";
    }

    if (hasRecommendation) {
      fillColor = "#FCD34D";
      strokeColor = "#D97706";
      fissureColor = "#B45309";
    }

    if (isSelected) {
      fillColor = "#4B6BFB";
      strokeColor = "#1D4ED8";
      fissureColor = "#FFFFFF";
      strokeWidth = 2.4;
    }

    const s = (tooth.scale || 1) * (isHovered && !isSelected ? 1.08 : 1);

    return (
      <g
        key={tooth.id}
        onClick={() => setSelectedTooth(tooth.id)}
        onMouseEnter={() => setHoveredToothId(tooth.id)}
        onMouseLeave={() => setHoveredToothId(null)}
        className="cursor-pointer group"
      >
        <text
          x={tooth.labelX}
          y={tooth.labelY}
          textAnchor="middle"
          dominantBaseline="central"
          className={`text-[12px] font-sans transition-all select-none ${
            isSelected
              ? "font-bold fill-slate-900"
              : isHovered
              ? "font-bold fill-primary scale-110"
              : hasTreatment || hasRecommendation
              ? "font-medium fill-slate-700"
              : "font-normal fill-slate-400 group-hover:fill-slate-600"
          }`}
        >
          {tooth.fdi}
        </text>

        <g
          transform={`translate(${tooth.cx}, ${tooth.cy}) rotate(${tooth.rotation}) scale(${s})`}
          className="transition-transform duration-200"
        >
          {(isSelected || isHovered) && (
            <ellipse
              cx="0"
              cy="0"
              rx="23"
              ry="21"
              fill="none"
              stroke={isSelected ? "#4B6BFB" : "#93B4FD"}
              strokeWidth="2"
              strokeDasharray={isSelected ? "4 3" : undefined}
              className={isSelected ? "animate-pulse" : ""}
            />
          )}

          {tooth.type === "molar" && (
            <>
              <path
                d="M -16,-12 C -11,-17 11,-17 16,-12 C 20,-7 20,7 16,13 C 11,18 -11,18 -16,13 C -20,7 -20,-7 -16,-12 Z"
                fill={fillColor}
                stroke={strokeColor}
                strokeWidth={strokeWidth}
                strokeLinejoin="round"
              />
              <path
                d="M -11,0 C -5,-2 5,-2 11,0 M 0,-12 C -1,-5 -1,5 0,12 M -6,-5 Q 0,0 -5,5 M 6,-5 Q 0,0 5,5"
                fill="none"
                stroke={fissureColor}
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </>
          )}

          {tooth.type === "premolar" && (
            <>
              <ellipse
                cx="0"
                cy="0"
                rx="14"
                ry="12"
                fill={fillColor}
                stroke={strokeColor}
                strokeWidth={strokeWidth}
              />
              <path
                d="M -8,0 C -3,-1 3,-1 8,0 M 0,-7 L 0,-2 M 0,2 L 0,7"
                fill="none"
                stroke={fissureColor}
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </>
          )}

          {tooth.type === "canine" && (
            <>
              <path
                d="M 0,-13 C 8,-9 11,0 8,11 C 3,14 -3,14 -8,11 C -11,0 -8,-9 0,-13 Z"
                fill={fillColor}
                stroke={strokeColor}
                strokeWidth={strokeWidth}
                strokeLinejoin="round"
              />
              <path
                d="M 0,-9 L 0,8 M -4,2 Q 0,4 4,2"
                fill="none"
                stroke={fissureColor}
                strokeWidth="1.1"
                strokeLinecap="round"
              />
            </>
          )}

          {tooth.type === "incisor" && (
            <>
              <rect
                x="-14"
                y="-9"
                width="28"
                height="18"
                rx="6"
                ry="6"
                fill={fillColor}
                stroke={strokeColor}
                strokeWidth={strokeWidth}
              />
              <path
                d="M -10,0 L 10,0 M -7,-4 Q 0,-3 7,-4"
                fill="none"
                stroke={fissureColor}
                strokeWidth="1.1"
                strokeLinecap="round"
              />
            </>
          )}
        </g>
      </g>
    );
  };

  return (
    <div className="w-full flex flex-col items-center select-none py-1 relative">
      <div className="w-full max-w-[440px] relative">
        <svg
          viewBox="40 25 540 635"
          className="w-full h-auto drop-shadow-xs"
        >
          <line
            x1="312"
            y1="120"
            x2="312"
            y2="570"
            stroke="#E2E8F0"
            strokeWidth="1"
            strokeDasharray="2 3"
          />
          <line
            x1="160"
            y1="342"
            x2="464"
            y2="342"
            stroke="#E2E8F0"
            strokeWidth="1"
            strokeDasharray="2 3"
          />

          {UPPER_TEETH.map(renderTooth)}
          {LOWER_TEETH.map(renderTooth)}
        </svg>

        {hoveredInfo && hoveredStatus && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20 bg-white/95 backdrop-blur-md border border-slate-200 rounded-xl p-3 shadow-lg max-w-[210px] text-center animate-fadeIn">
            <div className="flex items-center justify-center space-x-1.5 mb-1">
              <FontAwesomeIcon icon={faTooth} className="w-3 h-3 text-primary" />
              <span className="text-xs font-bold text-slate-800">
                ซี่ {hoveredInfo.id} ({hoveredInfo.nameEn})
              </span>
            </div>

            <p className="text-[10px] text-slate-500 mb-1.5">{hoveredInfo.nameTh}</p>

            {hoveredStatus.hasRecommendation && (
              <span className="inline-flex items-center space-x-1 text-[10px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md mb-1">
                <FontAwesomeIcon icon={faTriangleExclamation} className="w-2.5 h-2.5 mr-0.5" />
                <span>แนะนำให้รักษา</span>
              </span>
            )}

            {hoveredStatus.hasTreatment && (
              <span className="inline-flex items-center space-x-1 text-[10px] font-semibold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md mb-1">
                <FontAwesomeIcon icon={faCheck} className="w-2.5 h-2.5 mr-0.5" />
                <span>เคยรักษาแล้ว ({hoveredStatus.recordsCount} ครั้ง)</span>
              </span>
            )}

            {!hoveredStatus.hasTreatment && !hoveredStatus.hasRecommendation && (
              <span className="inline-block text-[10px] font-medium text-slate-400 bg-slate-50 px-2 py-0.5 rounded-md">
                สภาพฟันปกติ
              </span>
            )}

            <p className="text-[9px] text-slate-400 mt-1">คลิกเพื่อดูประวัติ / บันทึกการรักษา</p>
          </div>
        )}
      </div>
    </div>
  );
};
