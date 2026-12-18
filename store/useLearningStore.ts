'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { State } from '@/lib/types';

type Actions = {
  enroll: (courseId: string) => void;
  visit: (courseId: string, lessonId: string, at: number) => void;
  tick: (lessonId: string, position: number, duration: number, day: string) => void;
  seek: (lessonId: string, position: number) => void;
  toggle: (courseId: string, lessonId: string) => void;
  reset: () => void;
};

const initial: State = { enrolled: [], completed: [], positions: {}, history: [], activity: {} };
// Returns the same array when nothing changes, so subscribers do not re-render.
const add = (list: string[], id: string) => (list.includes(id) ? list : [...list, id]);

export const useLearningStore = create<State & Actions>()(
  persist(
    (set) => ({
      ...initial,
      enroll: (courseId) => set((s) => ({ enrolled: add(s.enrolled, courseId) })),
      visit: (courseId, lessonId, at) =>
        set((s) => ({
          enrolled: add(s.enrolled, courseId),
          history: [
            { courseId, lessonId, at },
            ...s.history.filter((h) => h.lessonId !== lessonId),
          ],
        })),
      tick: (lessonId, position, duration, day) =>
        set((s) => ({
          positions: { ...s.positions, [lessonId]: position },
          completed: position >= duration * 0.9 ? add(s.completed, lessonId) : s.completed,
          activity: { ...s.activity, [day]: (s.activity[day] || 0) + 1 },
        })),
      seek: (lessonId, position) =>
        set((s) => ({ positions: { ...s.positions, [lessonId]: position } })),
      toggle: (courseId, lessonId) =>
        set((s) =>
          s.completed.includes(lessonId)
            ? { completed: s.completed.filter((id) => id !== lessonId) }
            : { enrolled: add(s.enrolled, courseId), completed: [...s.completed, lessonId] },
        ),
      reset: () => set(initial),
    }),
 
    { name: 'learnspace-progress'},
  ),
);
