import './globals.css';
import type { ReactNode } from 'react';
import Nav from '@/components/Nav';
export const metadata = { title: 'LearnSpace', description: 'Learning management platform' };
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
          <div className="flex min-h-screen flex-col">
            <Nav />
            <main className="mx-auto w-full max-w-[1180px] flex-1 p-4 md:p-8">{children}</main>
            <footer className="mt-12 bg-ink px-4 py-8 text-center text-sm text-white/70">
              LearnSpace. Learn at your own pace.
            </footer>
          </div>
      </body>
    </html>
  );
}
