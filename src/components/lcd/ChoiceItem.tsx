'use client';

import type { ReactElement, ReactNode } from 'react';
import { DropdownMenuItem } from '@chocorot/lcdesign';

interface ChoiceItemProps {
  isCurrent: boolean;
  onSelect: () => void;
  children: ReactNode;
}

/** Menu item with a ">" cursor on the current choice. */
export function ChoiceItem({ isCurrent, onSelect, children }: ChoiceItemProps): ReactElement {
  return (
    <DropdownMenuItem onSelect={onSelect}>
      <span>
        <span className="site-cursor" aria-hidden="true">
          {isCurrent ? '>' : ''}
        </span>
        {children}
      </span>
    </DropdownMenuItem>
  );
}
