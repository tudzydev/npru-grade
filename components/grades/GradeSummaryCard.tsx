"use client";

import React from "react";
import { SemesterData } from "@/types/grade";
import SemesterSelector from "./SemesterSelector";

interface GradeSummaryCardProps {
  semesters: SemesterData[];
  currentSemester: SemesterData;
  onSelectSemester: (id: string) => void;
}

const gradePoints: Record<string, number> = {
  A: 4.0,
  "B+": 3.5,
  B: 3.0,
  "C+": 2.5,
  C: 2.0,
  "D+": 1.5,
  D: 1.0,
  F: 0.0,
};

export default function GradeSummaryCard({
  semesters,
  currentSemester,
  onSelectSemester,
}: GradeSummaryCardProps) {
  // หน่วยกิตรวมทั้งหมดในเทอมนั้น
  const totalCredits = currentSemester.courses.reduce(
    (sum, c) => sum + c.credits,
    0,
  );

  // คำนวณเฉพาะวิชาที่มีค่าเกรด (ไม่นับ P / PD)
  const gradedCourses = currentSemester.courses.filter(
    (c) => c.grade in gradePoints && c.credits > 0,
  );
  const gradedCredits = gradedCourses.reduce((sum, c) => sum + c.credits, 0);
  const totalPoints = gradedCourses.reduce(
    (sum, c) => sum + gradePoints[c.grade] * c.credits,
    0,
  );
  const gpa = gradedCredits > 0 ? totalPoints / gradedCredits : 0;

  return (
    <section
      aria-label="สรุปผลการเรียน"
      className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-2xs"
    >
      <div className="mb-4 flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-stone-400">
            มหาวิทยาลัยราชภัฏนครปฐม
          </p>
          <h2 className="mt-0.5 text-xl font-bold tracking-tight text-stone-800">
            ตรวจสอบคะแนนและเกรด
          </h2>
        </div>
        <span className="rounded-full bg-stone-100 px-2.5 py-1 text-[11px] font-medium text-stone-600">
          {currentSemester.status}
        </span>
      </div>

      {/* Dropdown เลือกภาคเรียน */}
      <SemesterSelector
        semesters={semesters}
        selectedId={currentSemester.id}
        onSelect={onSelectSemester}
      />

      {/* สรุป 3 คอลัมน์: GPA | X วิชา | Y หน่วยกิต */}
      <div className="mt-4 grid grid-cols-3 divide-x divide-stone-200/80 rounded-xl border border-stone-200/80 bg-stone-50/50 py-3">
        <div className="flex items-baseline justify-center gap-1.5 px-2">
          <span className="text-xs font-medium text-stone-500">GPA</span>
          <span className="text-xl font-bold text-stone-800">
            {gpa.toFixed(2)}
          </span>
        </div>

        <div className="flex items-baseline justify-center gap-1 px-2">
          <span className="text-base font-bold text-stone-800">
            {currentSemester.courses.length}
          </span>
          <span className="text-xs font-medium text-stone-500">วิชา</span>
        </div>

        <div className="flex items-baseline justify-center gap-1 px-2">
          <span className="text-base font-bold text-stone-800">
            {totalCredits}
          </span>
          <span className="text-xs font-medium text-stone-500">หน่วยกิต</span>
        </div>
      </div>
    </section>
  );
}
