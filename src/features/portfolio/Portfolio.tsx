import type { ReactElement } from 'react';
import { getTranslations } from 'next-intl/server';
import { Card, CardBody, Text } from '@chocorot/lcdesign';
import { getRepositories } from '@/services/github';
import { PageHeader } from '@/components/molecules/PageHeader';
import { ProjectCard } from './ProjectCard';

export async function Portfolio(): Promise<ReactElement> {
  const repos = await getRepositories('Chocorot');
  const nt = await getTranslations('Navigation');
  const t = await getTranslations('Portfolio');

  return (
    <div className="flex w-full max-w-360 flex-col gap-10">
      <PageHeader title={nt('portfolio')} subtitle={t('title_desc')} />

      {repos.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo) => (
            <ProjectCard key={repo.id} repo={repo} noDescription={t('no_description')} />
          ))}
        </div>
      ) : (
        <Card>
          <CardBody>
            <Text className="site-muted text-center">{t('empty')}</Text>
          </CardBody>
        </Card>
      )}
    </div>
  );
}
