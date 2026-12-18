import Link from 'next/link';
import Icon, { type IconName } from './Icon';
import ProgressTrack from './ProgressTrack';
import { courses } from '@/lib/data';
import { lessonsOf } from '@/lib/selectors';
import type { Category, Course } from '@/lib/types';

const art: Record<Category, { icon: IconName; tone: string }> = {
  Development: { icon: 'code', tone: 'bg-ink text-sun' },
  Design: { icon: 'pen', tone: 'bg-accent text-white' },
  Data: { icon: 'data', tone: 'bg-soft text-ink' },
  Career: { icon: 'mic', tone: 'bg-sun text-[#8a242a]' },
};
// The half circles that make the card look like a tear-off ticket.
const notch = 'absolute -top-2.5 size-[18px] rounded-full bg-page';

export default function CourseCard({ course }: { course: Course }) {
  const lessons = lessonsOf(course);
  const { icon, tone } = art[course.category];
  return (
    <Link
      href={`/courses/${course.id}`}
      className="flex flex-col rounded-[18px] border border-line bg-white transition hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none"
    >
      <div className={`flex aspect-video items-center justify-center rounded-t-[17px] ${tone}`}>
        <Icon name={icon} size={56} />
      </div>
      <div className="relative mx-4 border-t-2 border-dashed border-line">
        <span className={`${notch} -left-[26px]`} />
        <span className={`${notch} -right-[26px]`} />
      </div>
      <div className="flex flex-1 flex-col px-5 py-4">
        <div className="flex justify-between text-xs font-bold">
          <span className="text-accent">{course.category}</span>
          <span className="text-muted">{String(courses.indexOf(course) + 1).padStart(2, '0')}</span>
        </div>
        <h3 className="mt-2 font-display text-2xl font-normal">{course.title}</h3>
        <p className="text-sm">
          {course.instructor}, {lessons.length} lessons
        </p>
        <div className="mt-auto">
          <ProgressTrack lessons={lessons} />
          <span className="mt-4 block border-t border-line pt-3 text-sm font-extrabold">
            View course <span className="text-accent">→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
