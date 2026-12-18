'use client';
import { useRef, useState } from 'react';
import Icon from './Icon';
import { useLearningStore } from '@/store/useLearningStore';
import { clock, dayKey } from '@/lib/selectors';
import type { Lesson } from '@/lib/types';

const VIDEO_SRC = '/videos/sample-lesson.webm';

export default function VideoPlayer({ courseId, lesson }: { courseId: string; lesson: Lesson }) {
  const visit = useLearningStore((s) => s.visit);
  const tick = useLearningStore((s) => s.tick);
  const saveSeek = useLearningStore((s) => s.seek);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [rate, setRate] = useState(1);
  const { id: lessonId, duration, title } = lesson;
  const position = useLearningStore((s) => s.positions[lessonId] ?? 0);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (!v.paused) return v.pause();
    if (v.currentTime >= duration) v.currentTime = 0;
    v.play().catch(() => setPlaying(false));
  };
  // The video owns the time; the store records it once per whole second.
  const onTimeUpdate = () => {
    const v = video.current;
    if (!v || v.seeking || (v.paused && !v.ended)) return;
    const second = Math.min(duration, Math.floor(v.currentTime));
    if (second !== position) tick(lessonId, second, duration, dayKey());
    if (second >= duration) v.pause();
  };
  const seek = (value: number) => {
    if (video.current) video.current.currentTime = value;
    saveSeek(lessonId, value);
  };
  const changeRate = (value: number) => {
    if (video.current) video.current.playbackRate = value;
    setRate(value);
  };

  return (
    <div className="mb-5 overflow-hidden rounded-2xl bg-[#041c42] text-white">
      <div className="relative">
        <video
          ref={video}
          src={VIDEO_SRC}
          className="aspect-video w-full object-cover"
          playsInline
          preload="auto"
          onLoadedMetadata={(e) => (e.currentTarget.currentTime = position)}
          onTimeUpdate={onTimeUpdate}
          onPlay={() => {
            setPlaying(true);
            visit(courseId, lessonId, Date.now());
          }}
          onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}
        />
        <button
          tabIndex={-1}
          aria-hidden={!failed}
          className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-xl font-bold"
          onClick={toggle}
          aria-label={playing ? 'Pause' : 'Play'}
        >
          {failed
            ? 'The video could not be loaded.'
            : !playing && (
                <>
                  <span className="grid size-19 place-items-center rounded-full bg-accent text-white">
                    <Icon name="play" size={30} />
                  </span>
                  {title}
                </>
              )}
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-3 p-3">
        <button
          className="grid size-11 place-items-center rounded-xl bg-white/10"
          onClick={toggle}
          aria-label={playing ? 'Pause' : 'Play'}
        >
          <Icon name={playing ? 'pause' : 'play'} />
        </button>
        <input
          type="range"
          className="h-11 min-w-30 flex-1 accent-accent"
          aria-label="Seek"
          min="0"
          max={duration}
          value={position}
          onChange={(e) => seek(Number(e.target.value))}
        />
        <span>
          {clock(position)} / {clock(duration)}
        </span>
        <select
          className="h-11 rounded-xl bg-white/10 px-3 focus-visible:outline-hidden"
          aria-label="Speed"
          value={rate}
          onChange={(e) => changeRate(Number(e.target.value))}
        >
          {[1, 1.5, 2, 4].map((r) => (
            <option className="text-ink" key={r} value={r}>
              {r}×
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
