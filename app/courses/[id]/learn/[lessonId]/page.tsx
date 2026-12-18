'use client';
import { btnPlain } from '@/components/ui';
import type { Lesson } from '@/lib/types';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import LessonSidebar from '@/components/LessonSidebar';
import VideoPlayer from '@/components/VideoPlayer';
import { useLearningStore } from '@/store/useLearningStore';
import { findCourse, lessonsOf } from '@/lib/selectors';

export default function LessonPage() {
  const { id, lessonId } = useParams<{ id: string; lessonId: string }>();
  const completed = useLearningStore((s) => s.completed);
  const toggle = useLearningStore((s) => s.toggle);
  const course = findCourse(id);
  const lessons = course ? lessonsOf(course) : [];
  const i = lessons.findIndex((l) => l.id === lessonId);
  if (!course || i < 0)
    return (
      <p>
        Lesson not found. <Link href="/">Browse courses</Link>
      </p>
    );
  const lesson = lessons[i];
  const go = (l: Lesson | undefined, label: string) =>
    l && (
      <Link className={btnPlain} href={`/courses/${id}/learn/${l.id}`}>
        {label}
      </Link>
    );
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div>
        {/* key remounts the player, so playback state resets per lesson */}
        <VideoPlayer key={lesson.id} courseId={id} lesson={lesson} />
        <h1>{lesson.title}</h1>
        <p>A mock lesson from {course.title}. It completes at 90% watched.</p>
        <div className="my-4 flex flex-wrap gap-2">
          {go(lessons[i - 1], 'Previous lesson')}
          <button className={btnPlain} onClick={() => toggle(id, lessonId)}>
            {completed.includes(lessonId) ? 'Mark as incomplete' : 'Mark as complete'}
          </button>
          {go(lessons[i + 1], 'Next lesson')}
        </div>
      </div>
      <LessonSidebar course={course} activeId={lessonId} />
    </div>
  );
}
