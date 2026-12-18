'use client';
import { card, row } from '@/components/ui';
import type { HistoryEntry } from '@/lib/types';
import Link from 'next/link';
import { useLearningStore } from '@/store/useLearningStore';
import { clock, dayKey, findCourse, findLesson } from '@/lib/selectors';

export default function History() {
  const history = useLearningStore((s) => s.history);
  const completed = useLearningStore((s) => s.completed);
  const positions = useLearningStore((s) => s.positions);
  const days: Record<string, HistoryEntry[]> = {};
  history.forEach((h) => (days[dayKey(new Date(h.at))] ||= []).push(h));
  return (
    <>
      <h1>
        Learning <em>history</em>
      </h1>
      {!history.length && (
        <p>
          Nothing yet. <Link href="/">Pick a course</Link> and play a lesson.
        </p>
      )}
      {Object.entries(days).map(([day, items]) => (
        <section key={day} className={`${card} mb-4`}>
          <h3>{day === dayKey() ? 'Today' : day}</h3>
          {items.map((h) => {
            const lesson = findLesson(h.lessonId);
            if (!lesson) return null;
            return (
              <Link
                key={h.lessonId}
                className={row}
                href={`/courses/${h.courseId}/learn/${h.lessonId}`}
              >
                <span>
                  <b>{lesson.title}</b>
                  <br />
                  <small>{findCourse(h.courseId)?.title}</small>
                </span>
                <small>
                  {completed.includes(h.lessonId)
                    ? 'Completed'
                    : `Stopped at ${clock(positions[h.lessonId] || 0)}`}
                  , {new Date(h.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </small>
              </Link>
            );
          })}
        </section>
      ))}
    </>
  );
}
