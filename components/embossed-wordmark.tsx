'use client';

import type { PointerEvent } from 'react';

/** Large company name pressed into the page; an accent light follows the cursor on hover. */
export function EmbossedWordmark() {
  const follow = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--gx', `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty('--gy', `${event.clientY - box.top}px`);
  };

  return (
    <div aria-hidden="true" className="emboss" onPointerMove={follow}>
      <span className="emboss-base">Cinqode</span>
      <span className="emboss-shine">Cinqode</span>
    </div>
  );
}
