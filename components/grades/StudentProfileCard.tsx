import React from "react";
import { StudentProfile } from "@/types/grade";
import { CheckCircle2 } from "lucide-react";

interface StudentProfileCardProps {
  profile: StudentProfile;
}

export default function StudentProfileCard({
  profile,
}: StudentProfileCardProps) {
  const infoRows = [
    { label: "รหัสนักศึกษา", value: profile.studentId },
    { label: "ชื่อ - นามสกุล", value: profile.nameTh },
    { label: "ชื่อภาษาอังกฤษ", value: profile.nameEn },
    { label: "วัน เดือน ปีเกิด", value: profile.birthDate },
    { label: "หมู่เรียน", value: profile.section },
    { label: "สาขาวิชา", value: profile.major },
    { label: "คณะ", value: profile.faculty },
    { label: "อาจารย์ที่ปรึกษา", value: profile.advisor },
  ];

  return (
    <section className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-2xs">
      <div className="mb-4 flex items-center justify-between">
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
          ตรวจวุฒิ: {profile.qualificationStatus}
        </span>
      </div>

      <div className="divide-y divide-stone-100 rounded-xl border border-stone-100 bg-stone-50/40 px-4">
        {infoRows.map((row) => (
          <div
            key={row.label}
            className="flex flex-col py-3 sm:flex-row sm:justify-between"
          >
            <span className="text-xs text-stone-400">{row.label}</span>
            <span className="mt-0.5 text-sm font-medium text-stone-800 sm:mt-0">
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
