'use client';

import { useEffect, useState, type CSSProperties, type JSX } from 'react';
import { Button } from './ui/controls';
import styles from './party-wizard.module.css';

const CONFETTI_COLORS = ['#b89452', '#7d6397', '#537d73', '#b96452'];

export function PartyWizard(): JSX.Element {
  const [celebrating, setCelebrating] = useState(false);
  const [hasCast, setHasCast] = useState(false);

  useEffect(() => {
    if (!celebrating) return;
    const timeout = window.setTimeout(() => setCelebrating(false), 3400);
    return () => window.clearTimeout(timeout);
  }, [celebrating]);

  function castSpell(): void {
    setHasCast(true);
    setCelebrating(true);
  }

  return (
    <section
      id="party-wizard"
      aria-labelledby="party-wizard-title"
      className={`${styles.stage} scroll-mt-24 border-t border-[var(--ds-gray-alpha-400)] py-16 sm:py-20`}
      data-celebrating={celebrating}
    >
      {celebrating && (
        <div className={styles.confetti} aria-hidden="true">
          {Array.from({ length: 28 }, (_, index) => (
            <span
              key={index}
              style={{
                '--left': `${4 + ((index * 17) % 92)}%`,
                '--delay': `${(index % 7) * 85}ms`,
                '--turn': `${index % 2 === 0 ? 480 : -480}deg`,
                backgroundColor: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
              } as CSSProperties}
            />
          ))}
        </div>
      )}
      <div className="relative grid items-center gap-8 md:grid-cols-[1fr_220px] md:gap-12">
        <div>
          <p className="label-eyebrow text-gray-900">A little studio magic</p>
          <h2 id="party-wizard-title" className="font-editorial mt-5 text-heading-32 text-gray-1000 sm:text-[2.75rem] sm:leading-[1.05]">
            Meet the party wizard.
          </h2>
          <p className="mt-5 max-w-md text-copy-18 text-gray-900">
            Great art deserves a celebration. Our resident wizard has just the spell.
          </p>
          <Button
            size="large"
            onClick={celebrating ? () => setCelebrating(false) : castSpell}
            className="mt-7 cursor-pointer"
          >
            {celebrating ? 'End the spell' : hasCast ? 'Cast another spell' : 'Cast a party spell'}
            <svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor" className="size-4">
              <path d="m8 0 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" />
            </svg>
          </Button>
          <p role="status" className="mt-4 min-h-5 text-copy-14 text-gray-900">
            {celebrating ? 'Ta-da! A masterpiece of a party.' : hasCast ? 'A little magic, beautifully framed.' : 'No RSVP required.'}
          </p>
        </div>
        <div className={`${styles.portrait} mx-auto w-[200px] sm:w-[220px]`}>
          <svg viewBox="0 0 240 290" role="img" aria-label="A smiling party wizard in a star-covered purple hat, holding a golden wand">
            <rect x="10" y="10" width="220" height="270" rx="110" fill="#eee9e1" />
            <rect x="20" y="20" width="200" height="250" rx="100" fill="none" stroke="#b89452" />
            <ellipse cx="119" cy="250" rx="67" ry="9" fill="#ded5c8" />
            <path d="m78 174-27 68q67 24 136 0l-28-68Z" fill="#655078" />
            <path d="m109 182-10 70h40l-12-70" fill="#89749c" />
            <path d="M90 159q-11 27 29 57 40-30 29-57" fill="#faf6ed" />
            <ellipse cx="119" cy="144" rx="35" ry="38" fill="#d9a581" />
            <path d="M86 151q0 35 33 49 34-14 34-49-17 18-34 13-17 5-33-13" fill="#faf6ed" />
            <path d="m79 120 31-88 26 21 24 67Z" fill="#655078" />
            <ellipse cx="119" cy="121" rx="54" ry="10" fill="#7d6397" />
            <path d="m108 69 3 7 8 1-6 5 1 8-6-4-7 4 2-8-6-5 8-1Z" fill="#dfc489" />
            <path d="m132 97 2 4 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1Z" fill="#dfc489" />
            <path d="M98 143q5-6 10 0m23 0q5-6 10 0" fill="none" stroke="#473243" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="119" cy="155" rx="6" ry="8" fill="#c98c6f" />
            <path d="M111 170q8 7 16 0" fill="none" stroke="#473243" strokeWidth="2.5" strokeLinecap="round" />
            <path d="m157 186 25-17" stroke="#655078" strokeWidth="21" strokeLinecap="round" />
            <circle cx="185" cy="167" r="10" fill="#d9a581" />
            <path d="m181 184 17-67" stroke="#b89452" strokeWidth="5" strokeLinecap="round" />
            <path d="m200 92 5 13 14 4-14 4-5 13-4-13-14-4 14-4Z" fill="#b89452" />
            <path d="m48 159 3 8 8 2-8 3-3 8-3-8-8-3 8-2Zm137-107 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="#537d73" />
            <path d="m78 214 3 7 8 2-8 2-3 8-2-8-8-2 8-2Z" fill="#dfc489" />
          </svg>
        </div>
      </div>
    </section>
  );
}
