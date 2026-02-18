import { type ReactNode } from 'react';
import { BangaloreBackground } from './BangaloreBackground';

interface InviteLayoutProps {
  children: ReactNode;
}

export function InviteLayout({ children }: InviteLayoutProps) {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <BangaloreBackground />
      <div className="relative z-10">
        <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>
        <footer className="relative z-10 mt-16 border-t border-romantic-border/20 bg-romantic-cream/80 py-6 backdrop-blur-sm">
          <div className="mx-auto max-w-4xl px-4 text-center text-sm text-romantic-text/70">
            <p>
              Built with <span className="text-romantic-rose">♥</span> using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== 'undefined' ? window.location.hostname : 'bangalore-date-invite'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-romantic-peach hover:text-romantic-rose transition-colors"
              >
                caffeine.ai
              </a>
            </p>
            <p className="mt-1 text-xs">© {new Date().getFullYear()}</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
