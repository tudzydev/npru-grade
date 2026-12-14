"use client";

import React, { useState } from "react";
import { Course } from "@/types/grade";
import { ChevronDown } from "lucide-react";

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-4 shadow-2xs transition hover:border-stone-300">
      <div>
        {/* บรรทัดที่ 1: รหัสวิชา | X หน่วยกิต */}
        <p className="text-xs font-medium text-stone-400">
          {course.code} <span className="mx-1">|</span> {course.credits}{" "}
          หน่วยกิต
        </p>

        {/* บรรทัดที่ 2: ชื่อวิชา */}
        <h3 className="mt-1 text-base font-semibold text-stone-800">
          {course.nameTh}
        </h3>

        {/* บรรทัดที่ 3: คะแนนรวม (ซ้าย) + ป้ายเกรด (ขวา) */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold tracking-tight text-stone-800">
              {course.totalScore}
            </span>
            <span className="text-xs font-medium text-stone-400">
              / {course.maxScore}
            </span>
          </div>

          <span className="rounded-lg border border-stone-200/90 bg-stone-50 px-2.5 py-1 text-xs font-semibold text-stone-700">
            เกรด {course.grade}
          </span>
        </div>
      </div>

      {/* บรรทัดที่ 4: ปุ่มกดเปิด-ปิด "คะแนนแยกส่วน" */}
      <div className="mt-4">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center justify-between rounded-xl border border-stone-200/90 bg-stone-50/40 px-3.5 py-2 text-xs font-medium text-stone-600 transition hover:bg-stone-100/70"
        >
          <span>คะแนนแยกส่วน</span>
          <ChevronDown
            className={`h-4 w-4 text-stone-400 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* รายละเอียดคะแนนแยกส่วนเมื่อกดเปิด */}
        {isOpen && course.breakdown && (
          <div className="mt-2 space-y-2 rounded-xl border border-stone-100 bg-stone-50/60 p-3 text-xs">
            {course.breakdown.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between"
              >
                <span className="text-stone-500">{item.label}</span>
                <span className="font-semibold text-stone-800">
                  {item.score}{" "}
                  <span className="font-normal text-stone-400">
                    / {item.max}
                  </span>
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
