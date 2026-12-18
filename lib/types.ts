export type Category = 'Development' | 'Design' | 'Data' | 'Career';
export type Lesson = { id: string; title: string; duration: number };
export type Course = {
  id: string;
  title: string;
  category: Category;
  level: string;
  instructor: string;
  hue: number;
  about: string;
  modules: { name: string; lessons: Lesson[] }[];
};
export type HistoryEntry = { courseId: string; lessonId: string; at: number };
export type State = {
  enrolled: string[]; // course ids
  completed: string[]; // lesson ids
  positions: Record<string, number>; // lesson id to seconds
  history: HistoryEntry[];
  activity: Record<string, number>; // day to seconds watched
};
