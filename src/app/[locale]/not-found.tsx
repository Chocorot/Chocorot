import { useTranslations } from 'next-intl';
import { ErrorDisplay } from '@/components/atoms/ErrorDisplay';

export default function NotFoundPage() {
  const t = useTranslations('Errors.404');

  return (
    <div className="flex w-full grow flex-col items-center justify-center">
      <ErrorDisplay
        code="404"
        title={t('title')}
        description={t('description')}
        buttonText={t('button')}
      />
    </div>
  );
}
