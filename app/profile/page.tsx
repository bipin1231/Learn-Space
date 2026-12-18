'use client';
import { btnPlain, btnPrimary, card, grid } from '@/components/ui';
import Link from 'next/link';
import CourseCard from '@/components/CourseCard';
import { useLearningStore } from '@/store/useLearningStore';
import { courses } from '@/lib/data';
import { clock, courseProgress, lastDays, streak } from '@/lib/selectors';

export default function Profile() {
  const enrolled = useLearningStore((s) => s.enrolled);
  const activity = useLearningStore((s) => s.activity);
  const completed = useLearningStore((s) => s.completed);
  const reset = useLearningStore((s) => s.reset);
  const mine = courses.filter((c) => enrolled.includes(c.id));
  const week = lastDays(activity);
  const max = Math.max(60, ...week.map((d) => d.seconds));
  const stats: [string, string | number][] = [
    ['Day streak', streak(activity)],
    ['Time watched', clock(Object.values(activity).reduce((a, b) => a + b, 0))],
    ['Lessons completed', completed.length],
    ['Courses finished', mine.filter((c) => courseProgress(c, completed).pct === 100).length],
  ];
  return (
    <>
      <h1>
        Student <em>dashboard</em>
      </h1>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(([k, v]) => (
          <div key={k} className={card}>
            <b className="block text-3xl font-extrabold text-brand">{v}</b>
            <small>{k}</small>
          </div>
        ))}
      </div>
      <h2>Watch time, last 7 days</h2>
      <div className={`${card} flex min-h-45 items-end justify-around`}>
        {week.map((d) => (
          <div key={d.label} className="flex flex-col items-center gap-1">
            <small>{clock(d.seconds)}</small>
            <i
              className="w-7 rounded-lg bg-brand"
              style={{ height: (d.seconds / max) * 100 + 4 }}
            />
            <small>{d.label}</small>
          </div>
        ))}
      </div>
      <h2>My courses</h2>
      {!mine.length && (
        <div className={card}>
          You haven’t enrolled yet.{' '}
          <Link className={btnPrimary} href="/">
            Browse courses
          </Link>
        </div>
      )}
      <div className={grid}>
        {mine.map((c) => (
          <CourseCard key={c.id} course={c} />
        ))}
      </div>
      <p>
        <button className={`${btnPlain} mt-4`} onClick={() => reset()}>
          Reset demo data
        </button>
      </p>
    </>
  );
}
