import type { PixelIconName } from '@chocorot/lcdesign';

export interface AppMetadata {
  id: string;
  slug: string;
  titleKey: string;
  descriptionKey: string;
  icon: PixelIconName;
}

export const APPS: AppMetadata[] = [
  {
    id: 'morse-beeper',
    slug: 'morse-beeper',
    titleKey: 'Apps.beeper',
    descriptionKey: 'Apps.beeper_desc',
    icon: 'sound',
  },
  {
    id: 'pi-display',
    slug: 'pi-display',
    titleKey: 'Apps.pi',
    descriptionKey: 'Apps.pi_desc',
    icon: 'code',
  },
  {
    id: 'clicker',
    slug: 'clicker',
    titleKey: 'Apps.clicker',
    descriptionKey: 'Apps.clicker_desc',
    icon: 'plus',
  },
  {
    id: 'color-picker',
    slug: 'color-picker',
    titleKey: 'Apps.color_picker',
    descriptionKey: 'Apps.color_picker_desc',
    icon: 'star',
  },
  {
    id: 'q-art-scanner',
    slug: 'q-art-scanner',
    titleKey: 'Apps.q_art_scanner',
    descriptionKey: 'Apps.q_art_scanner_desc',
    icon: 'search',
  },
];
