import type { ReactElement } from 'react';
import { useFormatter } from 'next-intl';
import { Badge, Card, CardBody, Heading, PixelIcon, Separator, Text } from '@chocorot/lcdesign';
import type { Repository } from '@/services/github';

interface ProjectCardProps {
  repo: Repository;
  /** Shown when the repository has no description. */
  noDescription: string;
}

/** One GitHub repository; the whole card links to it. */
export function ProjectCard({ repo, noDescription }: ProjectCardProps): ReactElement {
  const format = useFormatter();

  return (
    <Card interactive asChild>
      <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
        <CardBody className="h-full">
          <div className="flex h-full flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <Heading level={3} className="min-w-0 wrap-anywhere">{repo.name}</Heading>
              <PixelIcon name="external" className="shrink-0" />
            </div>
            <Text className="wrap-anywhere">{repo.description || noDescription}</Text>
            <Separator variant="dotted" className="mt-auto" />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex min-w-0 flex-wrap items-center gap-2">
                {repo.language && <Badge>{repo.language}</Badge>}
                <span className="flex items-center gap-1">
                  <PixelIcon name="star" /> {repo.stargazers_count}
                </span>
              </div>
              <Text className="site-muted">{format.dateTime(new Date(repo.updated_at), { dateStyle: 'medium' })}</Text>
            </div>
          </div>
        </CardBody>
      </a>
    </Card>
  );
}
