"use client";

import React from "react";
import { BarChart2, User, LogOut } from "lucide-react";

export type ActiveTab = "grades" | "profile";

interface StudentNavbarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
}

export default function StudentNavbar({
  activeTab,
  onTabChange,
}: StudentNavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto max-w-xl px-4 pt-3.5 pb-3">
        {/* แถวบน: โลโก้ + ชื่อระบบ และปุ่มออกจากระบบ */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src="https://npru.ac.th/assets/img/Npru-logo.png"
              alt="NPRU Logo"
              className="h-7 w-7 object-contain"
            />
            <span className="text-base font-bold tracking-tight text-stone-800">
              NPRU Student
            </span>
          </div>

          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-600 transition hover:bg-stone-50 active:scale-95"
          >
            <LogOut className="h-3.5 w-3.5 text-stone-500" />
            ออกจากระบบ
          </button>
        </div>

        {/* แถวล่าง: Segmented Tab (คะแนนและเกรด | ประวัตินักศึกษา) */}
        <div className="mt-3.5 grid grid-cols-2 rounded-xl border border-stone-200/90 bg-stone-50 p-1">
          <button
            type="button"
            onClick={() => onTabChange("grades")}
            className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition-all ${
              activeTab === "grades"
                ? "bg-stone-700 text-white shadow-xs"
                : "text-stone-600 hover:text-stone-900"
            }`}
          >
            <BarChart2 className="h-3.5 w-3.5" />
            คะแนนและเกรด
          </button>

          <button
            type="button"
            onClick={() => onTabChange("profile")}
            className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition-all ${
              activeTab === "profile"
                ? "bg-stone-700 text-white shadow-xs"
                : "text-stone-600 hover:text-stone-900"
            }`}
          >
            <User className="h-3.5 w-3.5" />
            ประวัตินักศึกษา
          </button>
        </div>
      </div>
    </header>
  );
}
