import type { ReactElement } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ErrorDisplay } from '@/components/atoms/ErrorDisplay';

export default function NotFoundPage(): ReactElement {
  const t = useTranslations('Errors.404');
  const locale: string = useLocale();

  return (
    <div className="flex w-full grow flex-col items-center justify-center">
      <ErrorDisplay
        code="404"
        title={t('title')}
        description={t('description')}
        buttonText={t('button')}
        href={`/${locale}`}
      />
    </div>
  );
}
