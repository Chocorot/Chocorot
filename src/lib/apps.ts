import type { PixelIconName } from '@chocorot/lcdesign';

export type AppSlug = 'morse-beeper' | 'pi-display' | 'clicker' | 'color-picker' | 'q-art-scanner';

export interface AppMetadata {
  id: string;
  slug: AppSlug;
  messagesKey: 'MorseBeeper' | 'PiDisplay' | 'Clicker' | 'ColorStudio' | 'QArtScanner';
  titleKey: string;
  descriptionKey: string;
  icon: PixelIconName;
}

export const APPS: AppMetadata[] = [
  {
    id: 'morse-beeper',
    slug: 'morse-beeper',
    messagesKey: 'MorseBeeper',
    titleKey: 'Apps.beeper',
    descriptionKey: 'Apps.beeper_desc',
    icon: 'sound',
  },
  {
    id: 'pi-display',
    slug: 'pi-display',
    messagesKey: 'PiDisplay',
    titleKey: 'Apps.pi',
    descriptionKey: 'Apps.pi_desc',
    icon: 'code',
  },
  {
    id: 'clicker',
    slug: 'clicker',
    messagesKey: 'Clicker',
    titleKey: 'Apps.clicker',
    descriptionKey: 'Apps.clicker_desc',
    icon: 'plus',
  },
  {
    id: 'color-picker',
    slug: 'color-picker',
    messagesKey: 'ColorStudio',
    titleKey: 'Apps.color_picker',
    descriptionKey: 'Apps.color_picker_desc',
    icon: 'star',
  },
  {
    id: 'q-art-scanner',
    slug: 'q-art-scanner',
    messagesKey: 'QArtScanner',
    titleKey: 'Apps.q_art_scanner',
    descriptionKey: 'Apps.q_art_scanner_desc',
    icon: 'search',
  },
];
