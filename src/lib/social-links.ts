export type SocialPlatform = 'github' | 'youtube' | 'discord';

export interface SocialLink {
  platform: SocialPlatform;
  href: string;
  handle: string;
}

/** One list for the footer and the socials page. */
export const socialLinks: readonly SocialLink[] = [
  { platform: 'github', href: 'https://github.com/Chocorot', handle: 'Chocorot' },
  { platform: 'youtube', href: 'https://youtube.com/@Chocorot', handle: '@Chocorot' },
  { platform: 'discord', href: 'https://discord.com/users/chocorot', handle: 'chocorot' },
];
