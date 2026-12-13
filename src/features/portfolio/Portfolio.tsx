import type { ReactElement } from 'react';
import { getTranslations } from 'next-intl/server';
import { Card, CardBody, Heading, Text } from '@chocorot/lcdesign';
import { getRepositories } from '@/services/github';
import { PageHeader } from '@/components/molecules/PageHeader';
import { LCDesignFeature } from './LCDesignFeature';
import { ProjectCard } from './ProjectCard';

export async function Portfolio(): Promise<ReactElement> {
  const [repos, nt, t] = await Promise.all([
    getRepositories('Chocorot'),
    getTranslations('Navigation'),
    getTranslations('Portfolio'),
  ]);

  return (
    <div className="site-stack">
      <PageHeader title={nt('portfolio')} subtitle={t('title_desc')} />

      <LCDesignFeature />

      <section className="flex flex-col gap-4" aria-labelledby="github-repositories">
        <Heading level={2} id="github-repositories">
          {t('repos_title')}
        </Heading>
        {repos.length > 0 ? (
          <div className="site-grid site-repositories">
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
      </section>
    </div>
  );
}
