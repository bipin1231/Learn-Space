'use client';
import { btnAccent, hero } from '@/components/ui';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import LessonSidebar from '@/components/LessonSidebar';
import Ring from '@/components/Ring';
import { useLearningStore } from '@/store/useLearningStore';
import { courseProgress, findCourse } from '@/lib/selectors';

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const completed = useLearningStore((s) => s.completed);
  const enrolled = useLearningStore((s) => s.enrolled.includes(id));
  const enroll = useLearningStore((s) => s.enroll);
  const course = findCourse(id);
  if (!course)
    return (
      <p>
        Course not found. <Link href="/">Browse courses</Link>
      </p>
    );
  const { next, pct, total } = courseProgress(course, completed);
  return (
    <>
      <section className={`${hero} bg-ink`} style={{ '--h': course.hue } as CSSProperties}>
        <div>
          <h1 className="pr-20 lg:pr-0">{course.title}</h1>
          <p className="text-white/80">{course.about}</p>
          <p className="mt-1 text-white/80">
            Taught by {course.instructor}. {course.level}, {total} lessons.
          </p>
          {enrolled ? (
            <Link className={`${btnAccent} mt-6`} href={`/courses/${id}/learn/${next.id}`}>
              {pct === 100 ? 'Review course' : 'Continue learning'}
            </Link>
          ) : (
            <button className={`${btnAccent} mt-6`} onClick={() => enroll(id)}>
              Enroll in course
            </button>
          )}
        </div>
        <Ring pct={pct} />
      </section>
      <h2>Course content</h2>
      <LessonSidebar course={course} />
    </>
  );
}
