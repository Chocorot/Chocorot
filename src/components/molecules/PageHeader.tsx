import type { ReactElement } from 'react';
import { Heading, Text } from '@chocorot/lcdesign';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

/** Page title and optional one-line intro, the same on every page. */
export function PageHeader({ title, subtitle }: PageHeaderProps): ReactElement {
  return (
    <header className="flex min-w-0 flex-col items-start gap-2 wrap-anywhere">
      <Heading level={1}>{title}</Heading>
      {subtitle && <Text className="site-muted max-w-240">{subtitle}</Text>}
    </header>
  );
}
