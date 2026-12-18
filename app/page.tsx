'use client';
import { btnAccent, btnPlain, btnPrimary, card, grid, hero } from '@/components/ui';
import { useState } from 'react';
import Link from 'next/link';
import CourseCard from '@/components/CourseCard';
import Icon from '@/components/Icon';
import Ring from '@/components/Ring';
import { useLearningStore } from '@/store/useLearningStore';
import { courses } from '@/lib/data';
import { lessonsOf, courseProgress, findCourse, findLesson } from '@/lib/selectors';

export default function Discover() {
  const completed = useLearningStore((s) => s.completed);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const categories = ['All', ...new Set(courses.map((c) => c.category))];
  const shown = courses.filter(
    (c) =>
      (category === 'All' || c.category === category) &&
      `${c.title} ${c.instructor}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const last = useLearningStore((s) => s.history[0]);
  const featured = (last && findCourse(last.courseId)) || courses[0];
  const { pct, next } = courseProgress(featured, completed);
  const resume = last && !completed.includes(last.lessonId) ? findLesson(last.lessonId) : undefined;
  const target = resume ?? next;
  return (
    <>
      <section className={`${hero} bg-ink`}>
        <div>
          <h1 className="pr-20 text-3xl md:text-6xl lg:pr-0">
            {last ? 'Welcome back.' : 'Learn with focus.'}{' '}
            <em className="text-sun">{last ? 'Keep going.' : 'Start today.'}</em>
          </h1>
          <p className="text-white/80">
            {featured.title}: {target.title}
          </p>
          <Link className={`${btnAccent} mt-3`} href={`/courses/${featured.id}/learn/${target.id}`}>
            <Icon name="play" size={16} />
            {last ? 'Resume lesson' : 'Start lesson'}
          </Link>
        </div>
        <Ring pct={pct} />
      </section>
      <div className="relative mx-4 mt-4 grid grid-cols-3 rounded-[26px] border border-line bg-white p-5 text-center shadow-xl">
        {[
          ['Courses', courses.length],
          ['Lessons', courses.flatMap(lessonsOf).length],
          ['Completed', completed.length],
        ].map(([label, value]) => (
          <div key={label}>
            <strong className="font-display text-4xl font-normal">{value}</strong>
            <p className="text-sm">{label}</p>
          </div>
        ))}
      </div>
      <h2 className="text-3xl md:text-4xl">
        Choose your <em>next course.</em>
      </h2>
      <div className="my-4 flex flex-wrap gap-2">
        <label className="flex min-w-60 flex-1 items-center gap-2.5 rounded-xl border border-line bg-white px-3.5 focus-within:border-brand focus-within:ring-1 focus-within:ring-brand">
          <Icon name="search" />
          <input
            className="h-11 min-w-0 flex-1 bg-transparent focus-visible:outline-hidden"
            type="search"
            placeholder="Search courses or instructors"
            aria-label="Search courses"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        {categories.map((c) => (
          <button
            key={c}
            className={c === category ? btnPrimary : btnPlain}
            aria-pressed={c === category}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className={grid}>
        {shown.map((c) => (
          <CourseCard key={c.id} course={c} />
        ))}
      </div>
      {!shown.length && (
        <div className={card}>
          No courses match.{' '}
          <button
            className={btnPlain}
            onClick={() => {
              setQuery('');
              setCategory('All');
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
