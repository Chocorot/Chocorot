'use client';

import type { ReactElement } from 'react';
import { IconButton, PixelIcon, toast } from '@chocorot/lcdesign';

interface CopyHandleButtonProps {
  label: string;
  handle: string;
  copiedMessage: string;
}

export function CopyHandleButton({ label, handle, copiedMessage }: CopyHandleButtonProps): ReactElement {
  const copyHandle = async (): Promise<void> => {
    await navigator.clipboard.writeText(handle);
    toast(`${copiedMessage} ${handle}`);
  };

  return (
    <IconButton label={label} onClick={() => void copyHandle()} className="site-touch">
      <PixelIcon name="copy" />
    </IconButton>
  );
}
