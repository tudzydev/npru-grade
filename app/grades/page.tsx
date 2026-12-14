'use client';

import React, { useState } from 'react';
import { Course } from '@/types/grade';
import { ChevronDown } from 'lucide-react';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const [expanded, setExpanded] = useState(false);

  // โทนสีพาสเทลมินิมอลตามระดับเกรด
  const getGradeStyle = (grade: string) => {
    if (['A', 'B+'].includes(grade))
      return 'bg-emerald-50/90 text-emerald-700 border-emerald-200/60';
    if (['B', 'C+'].includes(grade))
      return 'bg-sky-50/90 text-sky-700 border-sky-200/60';
    if (['C', 'D+', 'D'].includes(grade))
      return 'bg-amber-50/90 text-amber-700 border-amber-200/60';
    if (['F', 'W', 'I'].includes(grade))
      return 'bg-rose-50/90 text-rose-700 border-rose-200/60';
    return 'bg-zinc-100 text-zinc-500 border-zinc-200/60'; // รอประกาศผล
  };

  return (
    <article className="overflow-hidden rounded-2xl border border-zinc-200/80 bg-white transition-all hover:border-zinc-300">
      {/* Main Card Area */}
      <div
        onClick={() => course.breakdown && setExpanded(!expanded)}
        className={`flex items-center justify-between gap-4 p-4 ${
          course.breakdown ? 'cursor-pointer active:bg-zinc-50/80' : ''
        }`}
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <span className="font-medium text-zinc-600">{course.code}</span>
            <span>•</span>
            <span>{course.credits} หน่วยกิต</span>
            <span>•</span>
            <span>กลุ่ม {course.section}</span>
          </div>

          <h3 className="mt-1 text-sm font-semibold leading-snug text-zinc-900">
            {course.nameTh}
          </h3>
          <p className="mt-0.5 truncate text-xs text-zinc-400">
            {course.instructor}
          </p>
        </div>

        {/* Grade Pill & Score */}
        <div className="flex shrink-0 flex-col items-end">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-2xl border text-base font-bold ${getGradeStyle(
              course.grade
            )}`}
          >
            {course.grade === '-' ? 'รอผล' : course.grade}
          </div>
          {course.totalScore !== undefined && (
            <span className="mt-1 text-[11px] font-medium text-zinc-400">
              {course.totalScore} คะแนน
            </span>
          )}
        </div>
      </div>

      {/* Expandable Score Breakdown */}
      {course.breakdown && (
        <>
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="flex w-full items-center justify-between border-t border-zinc-100 px-4 py-2.5 text-xs font-medium text-zinc-500 transition hover:bg-zinc-50"
          >
            <span>รายละเอียดคะแนน</span>
            <ChevronDown
              className={`h-4 w-4 text-zinc-400 transition-transform duration-200 ${
                expanded ? 'rotate-180' : ''
              }`}
            />
          </button>

          {expanded && (
            <div className="space-y-3 border-t border-zinc-100 bg-zinc-50/50 p-4">
              <ScoreProgressBar
                label="คะแนนเก็บ / งานที่มอบหมาย"
                score={course.breakdown.work}
                max={course.breakdown.maxWork}
              />
              <ScoreProgressBar
                label="สอบกลางภาค (Midterm)"
                score={course.breakdown.midterm}
                max={course.breakdown.maxMidterm}
              />
              <ScoreProgressBar
                label="สอบปลายภาค (Final)"
                score={course.breakdown.final}
                max={course.breakdown.maxFinal}
              />
            </div>
          )}
        </>
      )}
    </article>
  );
}

function ScoreProgressBar({
  label,
  score,
  max,
}: {
  label: string;
  score: number;
  max: number;
}) {
  const percentage = max > 0 ? Math.min(100, Math.round((score / max) * 100)) : 0;

  return (
    <div>
      <div className="mb-1.5 flex justify-between text-xs">
        <span className="text-zinc-500">{label}</span>
        <span className="font-medium text-zinc-800">
          {score} <span className="text-zinc-400">/ {max}</span>
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200/80">
        <div
          className="h-full rounded-full bg-rose-800/85 transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}