"use client";

import React, { useState } from "react";
import { mockSemesters, studentProfile } from "@/data/mockGrades";
import StudentNavbar, { ActiveTab } from "@/components/grades/StudentNavbar";
import GradeSummaryCard from "@/components/grades/GradeSummaryCard";
import CourseCard from "@/components/grades/CourseCard";
import { User, CheckCircle2 } from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("grades");
  // ค่าเริ่มต้นเป็น 1/2569 (หรือเปลี่ยนเป็น mockSemesters[0].id เพื่อเริ่มที่ 2/2569)
  const [selectedSemesterId, setSelectedSemesterId] =
    useState<string>("2569-1");

  const currentSemester =
    mockSemesters.find((s) => s.id === selectedSemesterId) || mockSemesters[0];

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-stone-900">
      {/* 1. Header & Tabs (ปรับ max-w-5xl ให้ขอบตรงกับเนื้อหา) */}
      <StudentNavbar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-5 pb-8">
        {activeTab === "grades" ? (
          <>
            {/* 2 & 3. กล่องเลือกภาคเรียน + สรุปผลการเรียน */}
            <GradeSummaryCard
              semesters={mockSemesters}
              currentSemester={currentSemester}
              onSelectSemester={setSelectedSemesterId}
            />

            {/* แถบข้อมูลนักศึกษาจริงใต้กล่องสรุปผล */}
            <div className="mt-3 flex items-center gap-1.5 px-1 text-xs text-stone-500">
              <User className="h-3.5 w-3.5 shrink-0 text-stone-400" />
              <span className="truncate">
                {studentProfile.nameTh} | {studentProfile.studentId} | หมู่เรียน{" "}
                {studentProfile.section}
              </span>
            </div>

            {/* 4. การ์ดรายวิชา (1 คอลัมน์บนมือถือ -> 2 คอลัมน์ที่ 768px -> 3 คอลัมน์ที่ 1024px) */}
            <section
              aria-label="รายการรายวิชา"
              className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3"
            >
              {currentSemester.courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </section>
          </>
        ) : (
          /* หน้าประวัตินักศึกษาฉบับเต็มของคุณณรงค์ศักดิ์ */
          <section className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-stone-400">
                  มหาวิทยาลัยราชภัฏนครปฐม
                </p>
                <h2 className="mt-0.5 text-xl font-bold text-stone-800">
                  ประวัตินักศึกษา
                </h2>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                ตรวจวุฒิ: {studentProfile.qualificationStatus}
              </span>
            </div>

            <div className="mt-4 divide-y divide-stone-100 rounded-xl border border-stone-100 bg-stone-50/40 px-4 text-sm">
              <div className="flex flex-col py-3 sm:flex-row sm:justify-between">
                <span className="text-xs text-stone-400">รหัสนักศึกษา</span>
                <span className="font-medium text-stone-800">
                  {studentProfile.studentId}
                </span>
              </div>
              <div className="flex flex-col py-3 sm:flex-row sm:justify-between">
                <span className="text-xs text-stone-400">ชื่อ - นามสกุล</span>
                <span className="font-medium text-stone-800">
                  {studentProfile.nameTh}
                </span>
              </div>
              <div className="flex flex-col py-3 sm:flex-row sm:justify-between">
                <span className="text-xs text-stone-400">ชื่อภาษาอังกฤษ</span>
                <span className="font-medium text-stone-800">
                  {studentProfile.nameEn}
                </span>
              </div>
              <div className="flex flex-col py-3 sm:flex-row sm:justify-between">
                <span className="text-xs text-stone-400">วัน เดือน ปีเกิด</span>
                <span className="font-medium text-stone-800">
                  {studentProfile.birthDate}
                </span>
              </div>
              <div className="flex flex-col py-3 sm:flex-row sm:justify-between">
                <span className="text-xs text-stone-400">หมู่เรียน</span>
                <span className="font-medium text-stone-800">
                  {studentProfile.section}
                </span>
              </div>
              <div className="flex flex-col py-3 sm:flex-row sm:justify-between">
                <span className="text-xs text-stone-400">สาขาวิชา</span>
                <span className="font-medium text-stone-800">
                  {studentProfile.major}
                </span>
              </div>
              <div className="flex flex-col py-3 sm:flex-row sm:justify-between">
                <span className="text-xs text-stone-400">คณะ</span>
                <span className="font-medium text-stone-800">
                  {studentProfile.faculty}
                </span>
              </div>
              <div className="flex flex-col py-3 sm:flex-row sm:justify-between">
                <span className="text-xs text-stone-400">อาจารย์ที่ปรึกษา</span>
                <span className="font-medium text-stone-800">
                  {studentProfile.advisor}
                </span>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
