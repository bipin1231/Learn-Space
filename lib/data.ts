import type { Category, Course } from '@/lib/types';
// Mock catalogue. Durations are short (seconds) so completion is easy to demo.
const course = (
  id: string,
  title: string,
  category: Category,
  level: string,
  instructor: string,
  hue: number,
  about: string,
  modules: [string, [string, number][]][],
): Course => {
  let n = 0;
  return {
    id,
    title,
    category,
    level,
    instructor,
    hue,
    about,
    modules: modules.map(([name, lessons]) => ({
      name,
      lessons: lessons.map(([t, duration]) => ({ id: `${id}-${++n}`, title: t, duration })),
    })),
  };
};
export const courses = [
  course(
    'react',
    'React from first principles',
    'Development',
    'Beginner',
    'Asha Karki',
    190,
    'Components, state and effects, learned by building small interfaces.',
    [
      [
        'Foundations',
        [
          ['Thinking in components', 60],
          ['JSX and props', 90],
        ],
      ],
      [
        'State',
        [
          ['useState and events', 75],
          ['Reducers and context', 120],
        ],
      ],
    ],
  ),
  course(
    'design',
    'Interface design basics',
    'Design',
    'Beginner',
    'Mira Shah',
    330,
    'Hierarchy, spacing and colour for people who build screens.',
    [
      [
        'Seeing',
        [
          ['Visual hierarchy', 60],
          ['Spacing systems', 80],
        ],
      ],
      ['Making', [['Colour and contrast', 90]]],
    ],
  ),
  course(
    'sql',
    'SQL for analysis',
    'Data',
    'Intermediate',
    'Rohan Thapa',
    255,
    'Answer real questions with joins, grouping and window functions.',
    [
      [
        'Querying',
        [
          ['Select and filter', 70],
          ['Joins', 100],
        ],
      ],
      [
        'Summarising',
        [
          ['Group by', 80],
          ['Window functions', 110],
        ],
      ],
    ],
  ),
  course(
    'speak',
    'Presenting your work',
    'Career',
    'All levels',
    'Nina Rai',
    20,
    'Explain decisions clearly in demos and interviews.',
    [
      [
        'Structure',
        [
          ['Tell the story', 60],
          ['Handle questions', 75],
        ],
      ],
    ],
  ),
];
