"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useApp } from "@/context/AppContext";
import { TEETH_DATA } from "@/lib/mockData";
import {
  CustomMap,
  Restoration,
  SEXTANTS,
  ToothCustom,
  getSextant,
  isCustomized,
  isWisdom,
  withDefaults,
  zoneOf,
  zoneRange,
} from "@/lib/dental";
import { ToothScene, ViewMode } from "@/components/dental/ToothScene";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheck,
  faTriangleExclamation,
  faTooth,
  faArrowRight,
  faRotateLeft,
} from "@fortawesome/free-solid-svg-icons";

type Mode = "setup" | "zone" | "symptom" | "history";

const STORAGE_KEY = "fintooth_teeth_custom_v1";

const SYMPTOM_TAGS = [
  "ปวดตุบๆ",
  "เสียวฟันเมื่อโดนของเย็น",
  "เสียวฟันเมื่อโดนของร้อน",
  "เหงือกบวมแดง",
  "ปวดเวลาเคี้ยว",
  "ปวดร้าวไปบริเวณอื่น",
];

const RESTO_OPTIONS: Array<{ id: Restoration; label: string }> = [
  { id: "none", label: "ไม่มี" },
  { id: "filling", label: "อุดฟัน" },
  { id: "crown", label: "ครอบฟัน" },
];

const STEPS: Array<{ id: Mode; no?: number; label: string }> = [
  { id: "setup", no: 1, label: "ปรับฟัน" },
  { id: "zone", no: 2, label: "เลือกโซน" },
  { id: "symptom", no: 3, label: "อาการ" },
  { id: "history", label: "ประวัติ" },
];

const VIEWS: Array<{ id: ViewMode; label: string }> = [
  { id: "all", label: "ทั้งหมด" },
  { id: "upper", label: "ฟันบน" },
  { id: "lower", label: "ฟันล่าง" },
];

/* ---------- small building blocks ---------- */
const Switch: React.FC<{ checked: boolean; onChange: (v: boolean) => void; label: string; hint?: string }> = ({
  checked,
  onChange,
  label,
  hint,
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    onClick={() => onChange(!checked)}
    className="w-full flex items-center justify-between gap-3 text-left py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-mono-600 rounded-md"
  >
    <span>
      <span className="block text-sm font-medium text-mono-900">{label}</span>
      {hint && <span className="block text-[11px] text-mono-600">{hint}</span>}
    </span>
    <span
      className={`shrink-0 w-10 h-6 rounded-full p-0.5 transition-colors ${checked ? "bg-mono-600" : "bg-mono-200"}`}
    >
      <span
        className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
          checked ? "translate-x-4" : "translate-x-0"
        }`}
      />
    </span>
  </button>
);

const Slider: React.FC<{
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  fmt: (v: number) => string;
  onChange: (v: number) => void;
  disabled?: boolean;
}> = ({ label, value, min, max, step, fmt, onChange, disabled }) => (
  <label className={`block py-1.5 ${disabled ? "opacity-40" : ""}`}>
    <span className="flex items-center justify-between text-xs text-mono-800 mb-1">
      <span className="font-medium">{label}</span>
      <span className="text-mono-600 tabular-nums">{fmt(value)}</span>
    </span>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full h-6 accent-mono-600"
    />
  </label>
);

const PrimaryButton: React.FC<{ onClick: () => void; disabled?: boolean; children: React.ReactNode }> = ({
  onClick,
  disabled,
  children,
}) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-mono-700 text-white hover:bg-mono-800 disabled:bg-mono-200 disabled:text-mono-500 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mono-700"
  >
    {children}
  </button>
);

/* ---------- main component ---------- */
export const DentalArchChart: React.FC = () => {
  const { selectedTooth, setSelectedTooth, getToothStatus, addSymptomReport } = useApp();

  const [mode, setMode] = useState<Mode>("setup");
  const [view, setView] = useState<ViewMode>("all");
  const [viewNonce, setViewNonce] = useState(0);
  const [showLabels, setShowLabels] = useState(true);
  const [focus, setFocus] = useState<number | null>(null);
  const [zone, setZone] = useState<number | null>(null);
  const [applyZone, setApplyZone] = useState(false);
  const [customs, setCustoms] = useState<CustomMap>({});
  const [hover, setHover] = useState<{ fdi: number; x: number; y: number } | null>(null);

  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [pain, setPain] = useState(5);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);

  /* persist the user's customised model on this device */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setCustoms(JSON.parse(raw) as CustomMap);
    } catch {
      /* ignore */
    }
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customs));
    } catch {
      /* ignore */
    }
  }, [customs]);

  const statusOf = useCallback(
    (fdi: number) => {
      const s = getToothStatus(fdi);
      return { treated: s.hasTreatment, recommended: s.hasRecommendation };
    },
    [getToothStatus]
  );

  const zdef = getSextant(zone);
  const sceneFocus = mode === "history" ? selectedTooth : focus;
  const nameOf = (fdi: number) => TEETH_DATA.find((t) => t.id === fdi);

  const patchTooth = (fdi: number, patch: Partial<ToothCustom>, wholeZone = false) => {
    setCustoms((prev) => {
      const ids = wholeZone ? getSextant(zoneOf(fdi))?.teeth ?? [fdi] : [fdi];
      const next: CustomMap = { ...prev };
      ids.forEach((id) => {
        next[id] = { ...prev[id], ...patch };
      });
      return next;
    });
  };

  const resetTooth = (fdi: number) =>
    setCustoms((prev) => {
      const next = { ...prev };
      delete next[fdi];
      return next;
    });

  const changeMode = (m: Mode) => {
    setMode(m);
    setSaved(false);
    if (m === "history") setView("all");
  };

  const chooseZone = (id: number | null) => {
    setZone(id);
    const z = getSextant(id);
    if (z) setView(z.jaw);
    setSaved(false);
  };

  const onPick = (fdi: number | null) => {
    if (mode === "history") {
      if (fdi) setSelectedTooth(fdi);
    } else if (mode === "setup") {
      setFocus(fdi);
    } else if (fdi) {
      chooseZone(zoneOf(fdi));
      setFocus(mode === "symptom" ? fdi : null);
    }
  };

  /* summary of the customised model */
  const summary = useMemo(() => {
    const ids = Object.keys(customs).map(Number);
    const c = (f: (x: ToothCustom) => boolean) => ids.filter((id) => f(withDefaults(customs[id]))).length;
    return {
      missing: c((x) => x.missing),
      impacted: c((x) => x.sink > 0 || x.tilt),
      resto: c((x) => x.resto !== "none"),
      moved: c((x) => x.dx !== 0 || x.dz !== 0 || x.rot !== 0),
      any: ids.some((id) => isCustomized(customs[id])),
    };
  }, [customs]);

  const handleSave = () => {
    if (!zdef) return;
    const missingList = Object.keys(customs)
      .map(Number)
      .filter((id) => withDefaults(customs[id]).missing)
      .sort((a, b) => a - b);
    const anchor =
      focus && zoneOf(focus) === zdef.id
        ? focus
        : zdef.teeth.find((t) => !withDefaults(customs[t]).missing) ?? zdef.teeth[0];
    const parts = [
      focus && zoneOf(focus) === zdef.id ? `ซี่ที่ระบุ: ${focus}` : "",
      missingList.length ? `ฟันที่หายไป: ${missingList.join(", ")}` : "",
      note.trim(),
    ].filter(Boolean);

    addSymptomReport({
      toothNumber: anchor,
      toothName: `${zdef.name} · ${zdef.th} (ซี่ ${zoneRange(zdef)})`,
      symptoms: symptoms.length ? symptoms : ["มีอาการผิดปกติทั่วไป"],
      painScale: pain,
      note: parts.join(" | "),
    });
    setSaved(true);
    setSymptoms([]);
    setNote("");
    setPain(5);
  };

  /* ---------- panels ---------- */
  const focusInfo = focus ? nameOf(focus) : null;
  const fc = focus ? withDefaults(customs[focus]) : null;

  const setupPanel = (
    <div className="space-y-3">
      <div>
        <h3 className="text-sm font-semibold text-mono-900">ปรับฟันให้เหมือนในปากคุณ</h3>
        <p className="text-xs text-mono-600 leading-relaxed">
          แตะซี่ฟันบนโมเดล แล้วปรับสภาพให้ตรงกับปากจริง จะได้นับตำแหน่งฟันได้ถูกซี่
        </p>
      </div>

      {!focus || !fc ? (
        <div className="rounded-xl bg-mono-50 border border-mono-200 p-3 space-y-2">
          <p className="text-xs text-mono-700">
            {summary.any
              ? `ปรับแล้ว: ฟันหาย ${summary.missing} · ฟันคุด ${summary.impacted} · ฟันเก/ยื่น ${summary.moved} · อุด/ครอบ ${summary.resto} ซี่`
              : "ยังไม่ได้ปรับซี่ไหน แตะซี่ฟันบนโมเดลเพื่อเริ่ม"}
          </p>
          {summary.any && (
            <button
              type="button"
              onClick={() => setCustoms({})}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-mono-700 underline underline-offset-2"
            >
              <FontAwesomeIcon icon={faRotateLeft} className="w-3 h-3" />
              ล้างการปรับทั้งหมด
            </button>
          )}
        </div>
      ) : (
        <div className="rounded-xl bg-mono-50 border border-mono-200 p-3 divide-y divide-mono-200">
          <div className="pb-2 flex items-start justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-mono-900">ซี่ {focus}</p>
              <p className="text-[11px] text-mono-600">{focusInfo?.nameTh}</p>
            </div>
            <button
              type="button"
              onClick={() => resetTooth(focus)}
              className="text-[11px] font-medium text-mono-700 underline underline-offset-2 shrink-0"
            >
              รีเซ็ตซี่นี้
            </button>
          </div>

          <Switch
            checked={fc.missing}
            onChange={(v) => patchTooth(focus, { missing: v })}
            label="ฟันหาย / ถอนไปแล้ว"
            hint="แสดงเป็นเงาโปร่งใส เพื่อให้ช่องว่างตรงกับในปาก"
          />

          {isWisdom(focus) && (
            <div className="py-2">
              <p className="text-xs font-semibold text-mono-800 mb-0.5">ฟันคุด / ฟันยังไม่ขึ้น</p>
              <Slider
                label="จมลงในเหงือก"
                value={fc.sink}
                min={0}
                max={1}
                step={0.05}
                fmt={(v) => `${Math.round(v * 100)}%`}
                onChange={(v) => patchTooth(focus, { sink: v })}
                disabled={fc.missing}
              />
              <Switch
                checked={fc.tilt}
                onChange={(v) => patchTooth(focus, { tilt: v })}
                label="เอียง 45 องศา"
              />
            </div>
          )}

          <div className="py-2">
            <p className="text-xs font-semibold text-mono-800 mb-0.5">ฟันซ้อน / ฟันเก / ฟันยื่น</p>
            <Slider
              label="ยื่นออก / ถอยเข้า"
              value={fc.dz}
              min={-4}
              max={5}
              step={0.5}
              fmt={(v) => (v === 0 ? "ปกติ" : v > 0 ? `ยื่น +${v}` : `ถอย ${v}`)}
              onChange={(v) => patchTooth(focus, { dz: v }, applyZone)}
              disabled={fc.missing}
            />
            <Slider
              label="เลื่อนซ้าย / ขวา"
              value={fc.dx}
              min={-4}
              max={4}
              step={0.5}
              fmt={(v) => (v === 0 ? "ปกติ" : v > 0 ? `+${v}` : `${v}`)}
              onChange={(v) => patchTooth(focus, { dx: v }, applyZone)}
              disabled={fc.missing}
            />
            <Slider
              label="หมุนซี่ฟัน"
              value={fc.rot}
              min={-40}
              max={40}
              step={5}
              fmt={(v) => `${v}°`}
              onChange={(v) => patchTooth(focus, { rot: v }, applyZone)}
              disabled={fc.missing}
            />
            <label className="flex items-center gap-2 text-[11px] text-mono-700 pt-1">
              <input
                type="checkbox"
                checked={applyZone}
                onChange={(e) => setApplyZone(e.target.checked)}
                className="w-4 h-4 accent-mono-600"
              />
              ใช้กับทั้งโซน ({getSextant(zoneOf(focus))?.name})
            </label>
          </div>

          <div className="pt-2">
            <p className="text-xs font-semibold text-mono-800 mb-1.5">เคยรักษามาแล้ว</p>
            <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="วัสดุอุดหรือครอบฟัน">
              {RESTO_OPTIONS.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  disabled={fc.missing}
                  aria-pressed={fc.resto === o.id}
                  onClick={() => patchTooth(focus, { resto: o.id })}
                  className={`py-2 rounded-lg text-xs font-medium border transition-colors disabled:opacity-40 ${
                    fc.resto === o.id
                      ? "bg-mono-700 text-white border-mono-700"
                      : "bg-white text-mono-800 border-mono-200 hover:bg-mono-100"
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-mono-500 mt-1.5">อุดฟันแสดงเป็นจุดสีเทา ครอบฟันแสดงเป็นวงแหวนสีเทา</p>
          </div>
        </div>
      )}

      <PrimaryButton onClick={() => changeMode("zone")}>
        ถัดไป: เลือกโซนที่รู้สึกปวด
        <FontAwesomeIcon icon={faArrowRight} className="w-3.5 h-3.5" />
      </PrimaryButton>
    </div>
  );

  const zonePanel = (
    <div className="space-y-3">
      <div>
        <h3 className="text-sm font-semibold text-mono-900">เลือกโซนที่รู้สึกปวด</h3>
        <p className="text-xs text-mono-600 leading-relaxed">
          แบ่งฟัน 32 ซี่เป็น 6 โซน เพราะอาการปวดร้าวมักทำให้ชี้ผิดซี่ แตะโซนด้านล่างหรือแตะฟันบนโมเดลก็ได้
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {SEXTANTS.map((z) => {
          const on = zone === z.id;
          const paired = zdef?.pair === z.id;
          return (
            <button
              key={z.id}
              type="button"
              onClick={() => chooseZone(z.id)}
              aria-pressed={on}
              className={`text-left rounded-xl border p-2.5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-mono-600 ${
                on
                  ? "bg-mono-700 border-mono-700 text-white"
                  : paired
                  ? "bg-mono-100 border-mono-400 text-mono-900"
                  : "bg-white border-mono-200 text-mono-900 hover:bg-mono-50"
              }`}
            >
              <span className="block text-xs font-semibold">{z.name}</span>
              <span className="block text-[11px] leading-tight">{z.th}</span>
              <span className={`block text-[10px] mt-0.5 ${on ? "text-mono-200" : "text-mono-600"}`}>
                ซี่ {zoneRange(z)}
              </span>
            </button>
          );
        })}
      </div>

      {zdef && (
        <div className="rounded-xl bg-mono-50 border border-mono-200 p-3 text-xs text-mono-800 leading-relaxed">
          <p>
            อาจมีอาการปวดร้าวมาจากโซนคู่สบ <span className="font-semibold">{getSextant(zdef.pair)?.name}</span> (
            {getSextant(zdef.pair)?.th}) ซึ่งทันตแพทย์จะตรวจให้ด้วย
          </p>
          <button
            type="button"
            onClick={() => chooseZone(zdef.pair)}
            className="mt-1.5 font-medium text-mono-700 underline underline-offset-2"
          >
            ดูโซนคู่สบ
          </button>
        </div>
      )}

      <PrimaryButton onClick={() => changeMode("symptom")} disabled={!zdef}>
        ถัดไป: ระบุอาการ
        <FontAwesomeIcon icon={faArrowRight} className="w-3.5 h-3.5" />
      </PrimaryButton>
    </div>
  );

  const symptomPanel = (
    <div className="space-y-3">
      <div>
        <h3 className="text-sm font-semibold text-mono-900">ระบุอาการในโซนนี้</h3>
        {zdef ? (
          <p className="text-xs text-mono-600">
            {zdef.name} · {zdef.th} (ซี่ {zoneRange(zdef)})
            {focus && zoneOf(focus) === zdef.id ? ` · ซี่ที่ระบุ ${focus}` : ""}
          </p>
        ) : (
          <button
            type="button"
            onClick={() => changeMode("zone")}
            className="text-xs font-medium text-mono-700 underline underline-offset-2"
          >
            ยังไม่ได้เลือกโซน ไปเลือกโซนก่อน
          </button>
        )}
      </div>

      {saved && (
        <div role="status" className="rounded-xl bg-mono-100 border border-mono-300 p-3 text-xs text-mono-900 flex items-start gap-2">
          <FontAwesomeIcon icon={faCheck} className="w-3.5 h-3.5 mt-0.5 shrink-0" />
          <span>
            บันทึกอาการแล้ว ส่งให้ทันตแพทย์ได้ที่หน้าปรึกษาหมอ
            <button
              type="button"
              onClick={() => {
                setZone(null);
                setFocus(null);
                changeMode("zone");
              }}
              className="block mt-1 font-medium underline underline-offset-2"
            >
              รายงานโซนอื่นเพิ่ม
            </button>
          </span>
        </div>
      )}

      <div className="flex flex-wrap gap-2" role="group" aria-label="ลักษณะอาการ">
        {SYMPTOM_TAGS.map((s) => {
          const on = symptoms.includes(s);
          return (
            <button
              key={s}
              type="button"
              aria-pressed={on}
              onClick={() => setSymptoms((p) => (on ? p.filter((x) => x !== s) : [...p, s]))}
              className={`px-3 py-2 rounded-full text-xs font-medium border transition-colors ${
                on ? "bg-mono-700 text-white border-mono-700" : "bg-white text-mono-800 border-mono-200 hover:bg-mono-100"
              }`}
            >
              {s}
            </button>
          );
        })}
      </div>

      <Slider
        label="ระดับความปวด"
        value={pain}
        min={0}
        max={10}
        step={1}
        fmt={(v) => `${v} / 10`}
        onChange={setPain}
      />

      <label className="block">
        <span className="text-xs font-medium text-mono-800">หมายเหตุ (ถ้ามี)</span>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={2}
          className="mt-1 w-full rounded-xl border border-mono-200 bg-white px-3 py-2 text-sm text-mono-900 focus:outline focus:outline-2 focus:outline-mono-600"
          placeholder="เช่น ปวดมาตั้งแต่เมื่อคืน"
        />
      </label>

      <PrimaryButton onClick={handleSave} disabled={!zdef || (symptoms.length === 0 && !note.trim())}>
        บันทึกอาการ
      </PrimaryButton>
    </div>
  );

  const historyPanel = (
    <div className="space-y-1">
      <h3 className="text-sm font-semibold text-mono-900">ประวัติการรักษา</h3>
      <p className="text-xs text-mono-600 leading-relaxed">
        แตะซี่ฟันบนโมเดลเพื่อดูประวัติและบันทึกการรักษาของซี่นั้น
        {selectedTooth ? ` (กำลังเลือกซี่ ${selectedTooth})` : ""}
      </p>
    </div>
  );

  const hoverInfo = hover ? nameOf(hover.fdi) : null;
  const hoverStatus = hover ? getToothStatus(hover.fdi) : null;
  const hoverCustom = hover ? withDefaults(customs[hover.fdi]) : null;

  return (
    <div className="w-full select-none space-y-3">
      {/* step tabs */}
      <div className="grid grid-cols-4 gap-1 p-1 bg-mono-100 rounded-xl" role="tablist" aria-label="ขั้นตอน">
        {STEPS.map((s) => {
          const on = mode === s.id;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => changeMode(s.id)}
              className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-mono-600 ${
                on ? "bg-white text-mono-900 shadow-sm" : "text-mono-700 hover:bg-mono-200"
              }`}
            >
              {s.no ? (
                <span
                  className={`w-5 h-5 rounded-full text-[11px] flex items-center justify-center ${
                    on ? "bg-mono-700 text-white" : "bg-mono-300 text-mono-900"
                  }`}
                >
                  {s.no}
                </span>
              ) : (
                <FontAwesomeIcon icon={faTooth} className="w-3 h-3" />
              )}
              <span>{s.label}</span>
            </button>
          );
        })}
      </div>

      {/* 3D stage */}
      <div className="relative mx-auto w-full max-w-[560px] aspect-[4/5] sm:aspect-square rounded-2xl bg-gradient-to-b from-mono-50 to-mono-100 border border-mono-200 overflow-hidden">
        <ToothScene
          view={view}
          viewNonce={viewNonce}
          showLabels={showLabels}
          customs={customs}
          statusOf={statusOf}
          focus={sceneFocus}
          zone={zone}
          highlightZones={mode === "zone" || mode === "symptom"}
          onPick={onPick}
          onHover={setHover}
        >
          {hover && hoverInfo && hoverStatus && hoverCustom && (
            <div
              className="absolute pointer-events-none z-20 bg-white/95 backdrop-blur-md border border-mono-200 rounded-xl p-2.5 shadow-lg max-w-[200px] text-center"
              style={{
                left: Math.min(Math.max(hover.x, 100), 440),
                top: Math.max(hover.y - 14, 80),
                transform: "translate(-50%, -100%)",
              }}
            >
              <p className="text-xs font-bold text-mono-900">
                ซี่ {hoverInfo.id} · {hoverInfo.nameEn}
              </p>
              <p className="text-[10px] text-mono-600 mb-1">{hoverInfo.nameTh}</p>
              <div className="flex flex-wrap justify-center gap-1">
                {hoverCustom.missing && (
                  <span className="text-[10px] font-semibold text-mono-700 bg-mono-100 px-2 py-0.5 rounded-md">ฟันหาย</span>
                )}
                {hoverStatus.hasRecommendation && (
                  <span className="inline-flex items-center text-[10px] font-semibold text-white bg-mono-800 px-2 py-0.5 rounded-md">
                    <FontAwesomeIcon icon={faTriangleExclamation} className="w-2.5 h-2.5 mr-1" />
                    แนะนำให้รักษา
                  </span>
                )}
                {hoverStatus.hasTreatment && (
                  <span className="inline-flex items-center text-[10px] font-semibold text-mono-800 bg-mono-200 px-2 py-0.5 rounded-md">
                    <FontAwesomeIcon icon={faCheck} className="w-2.5 h-2.5 mr-1" />
                    เคยรักษา {hoverStatus.recordsCount} ครั้ง
                  </span>
                )}
                {!hoverCustom.missing && !hoverStatus.hasTreatment && !hoverStatus.hasRecommendation && (
                  <span className="text-[10px] text-mono-600 bg-mono-100 px-2 py-0.5 rounded-md">สภาพฟันปกติ</span>
                )}
              </div>
            </div>
          )}
        </ToothScene>

        {/* view controls */}
        <div className="absolute top-2 left-2 right-2 flex items-start justify-between gap-2 pointer-events-none">
          <div className="inline-flex p-0.5 bg-white/90 border border-mono-200 rounded-lg pointer-events-auto" role="group" aria-label="มุมมอง">
            {VIEWS.map((v) => (
              <button
                key={v.id}
                type="button"
                aria-pressed={view === v.id}
                onClick={() => {
                  setView(v.id);
                  setViewNonce((n) => n + 1);
                }}
                className={`px-3 py-1.5 text-[11px] font-medium rounded-md transition-colors ${
                  view === v.id ? "bg-mono-700 text-white" : "text-mono-800 hover:bg-mono-100"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-pressed={showLabels}
            onClick={() => setShowLabels((s) => !s)}
            className={`pointer-events-auto px-3 py-1.5 text-[11px] font-medium rounded-lg border transition-colors ${
              showLabels ? "bg-mono-700 text-white border-mono-700" : "bg-white/90 text-mono-800 border-mono-200"
            }`}
          >
            เลขซี่
          </button>
        </div>

        <p className="absolute bottom-2 left-0 right-0 text-center text-[10px] text-mono-600 pointer-events-none">
          ลากเพื่อหมุน · บีบเพื่อซูม · แตะที่ซี่ฟัน
        </p>
      </div>

      {/* step panel */}
      <div className="rounded-2xl bg-white border border-mono-200 p-4" role="tabpanel">
        {mode === "setup" && setupPanel}
        {mode === "zone" && zonePanel}
        {mode === "symptom" && symptomPanel}
        {mode === "history" && historyPanel}
      </div>
    </div>
  );
};