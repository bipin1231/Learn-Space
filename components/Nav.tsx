'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  ['/', 'Courses'],
  ['/history', 'History'],
  ['/profile', 'Profile'],
] as const;

export default function Nav() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-white">
      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between px-4 md:px-8">
        <Link
          href="/"
          className="font-extrabold tracking-wide uppercase md:text-lg md:tracking-widest"
        >
          LearnSpace
        </Link>
        <nav className="flex gap-1">
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={
                path === href
                  ? 'page'
                  : href === '/' && path.startsWith('/courses')
                    ? 'true'
                    : undefined
              }
              className="flex min-h-11 items-center rounded-full px-3 text-sm font-semibold hover:text-accent aria-[current]:bg-soft"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
