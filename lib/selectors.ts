import { courses } from './data';
import type { Course, State } from './types';
export const findCourse = (id: string) => courses.find((c) => c.id === id);
export const lessonsOf = (c: Course) => c.modules.flatMap((m) => m.lessons);
export const findLesson = (id: string) => courses.flatMap(lessonsOf).find((l) => l.id === id);
export const dayKey = (d = new Date()) => d.toLocaleDateString('en-CA'); // local YYYY-MM-DD
export const clock = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export function courseProgress(course: Course, completed: string[]) {
  const lessons = lessonsOf(course);
  const done = lessons.filter((l) => completed.includes(l.id)).length;
  return {
    total: lessons.length,
    pct: Math.round((done / lessons.length) * 100),
    next: lessons.find((l) => !completed.includes(l.id)) || lessons[0],
  };
}
export function lastDays(activity: State['activity'], n = 7) {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (n - 1 - i));
    return {
      label: d.toLocaleDateString('en', { weekday: 'short' }),
      seconds: activity[dayKey(d)] || 0,
    };
  });
}
export function streak(activity: State['activity']) {
  const d = new Date();
  let count = 0;
  if (!activity[dayKey(d)]) d.setDate(d.getDate() - 1); // today is still open
  while (activity[dayKey(d)]) {
    count++;
    d.setDate(d.getDate() - 1);
  }
  return count;
}
