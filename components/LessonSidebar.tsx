import { card, row } from '@/components/ui';
import Icon from './Icon';
import type { Course } from '@/lib/types';
import { useLearningStore } from '@/store/useLearningStore';
import Link from 'next/link';
import ProgressTrack from './ProgressTrack';
import { clock, lessonsOf } from '@/lib/selectors';
export default function LessonSidebar({ course, activeId }: { course: Course; activeId?: string }) {
  const completed = useLearningStore((s) => s.completed);
  return (
    <aside className={card}>
      <h3>
        <Link href={`/courses/${course.id}`}>{course.title}</Link>
      </h3>
      <ProgressTrack lessons={lessonsOf(course)} />
      {course.modules.map((m) => (
        <section key={m.name}>
          <h4>{m.name}</h4>
          {m.lessons.map((l) => (
            <Link
              key={l.id}
              className={row}
              href={`/courses/${course.id}/learn/${l.id}`}
              aria-current={l.id === activeId ? 'page' : undefined}
            >
              <span className="flex items-center gap-2.5">
                <span
                  className={`grid size-7 shrink-0 place-items-center rounded-full ${completed.includes(l.id) ? 'bg-brand text-white' : 'bg-soft text-brand'}`}
                >
                  <Icon name={completed.includes(l.id) ? 'check' : 'play'} size={14} />
                </span>
                {l.title}
                {completed.includes(l.id) && <span className="sr-only">completed</span>}
              </span>
              <small>{clock(l.duration)}</small>
            </Link>
          ))}
        </section>
      ))}
    </aside>
  );
}
