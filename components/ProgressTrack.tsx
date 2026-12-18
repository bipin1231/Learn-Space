import { useLearningStore } from '@/store/useLearningStore';
import type { Lesson } from '@/lib/types';

// One segment per lesson: shows how much is left, not only a percentage.
export default function ProgressTrack({ lessons }: { lessons: Lesson[] }) {
  const completed = useLearningStore((s) => s.completed);
  const done = lessons.filter((l) => completed.includes(l.id)).length;
  return (
    <div className="mt-3">
      <div className="flex gap-1" aria-hidden="true">
        {lessons.map((l) => (
          <i
            key={l.id}
            className={`h-1.5 flex-1 rounded-full ${completed.includes(l.id) ? 'bg-accent' : 'bg-line'}`}
          />
        ))}
      </div>
      <small>
        {done} of {lessons.length} lessons complete
      </small>
    </div>
  );
}
