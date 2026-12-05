'use client';

import { useState } from 'react';
import type { ReactElement } from 'react';
import { useTranslations } from 'next-intl';
import { Button, Code, IconButton, PixelIcon, Text, Window, toast } from '@chocorot/lcdesign';

interface RgbColor {
  r: number;
  g: number;
  b: number;
}

interface HslColor {
  h: number;
  s: number;
  l: number;
}

interface ColorFormat {
  label: string;
  value: string;
}

function hexToRgb(hex: string): RgbColor {
  return {
    r: parseInt(hex.slice(1, 3), 16),
    g: parseInt(hex.slice(3, 5), 16),
    b: parseInt(hex.slice(5, 7), 16),
  };
}

function hueOf(r: number, g: number, b: number, max: number, delta: number): number {
  if (max === r) return (g - b) / delta + (g < b ? 6 : 0);
  if (max === g) return (b - r) / delta + 2;
  return (r - g) / delta + 4;
}

function hexToHsl(hex: string): HslColor {
  const { r, g, b } = hexToRgb(hex);
  const [red, green, blue] = [r / 255, g / 255, b / 255];
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const lightness = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l: Math.round(lightness * 100) };

  const delta = max - min;
  const saturation = lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min);
  const hue = hueOf(red, green, blue, max, delta) / 6;
  return { h: Math.round(hue * 360), s: Math.round(saturation * 100), l: Math.round(lightness * 100) };
}

function randomHexColor(): string {
  return `#${Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0')}`;
}

function colorFormats(hex: string): ColorFormat[] {
  const rgb = hexToRgb(hex);
  const hsl = hexToHsl(hex);
  return [
    { label: 'HEX', value: hex.toUpperCase() },
    { label: 'RGB', value: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` },
    { label: 'HSL', value: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` },
  ];
}

export function ColorPicker(): ReactElement {
  const t = useTranslations('Apps.ColorStudio');
  const common = useTranslations('Common');
  const [color, setColor] = useState<string>('#0c1434');

  const copyValue = async (value: string): Promise<void> => {
    await navigator.clipboard.writeText(value);
    toast(`${common('copied')} ${value}`);
  };

  return (
    <Window title={t('title')}>
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2">
          {/* The swatch is the content: the one place real colour is shown. */}
          <label className="site-swatch relative mx-auto aspect-square w-full max-w-80 cursor-pointer" style={{ backgroundColor: color }}>
            <span className="sr-only">{t('tip')}</span>
            <input
              type="color"
              value={color}
              onChange={(event) => setColor(event.target.value)}
              className="absolute inset-0 size-full cursor-pointer opacity-0"
            />
          </label>

          <div className="flex flex-col gap-4">
            {colorFormats(color).map((format) => (
              <div key={format.label} className="flex items-center justify-between gap-2">
                <Text>
                  <strong>{format.label}</strong> <Code>{format.value}</Code>
                </Text>
                <IconButton label={`${common('copy')} ${format.label}`} onClick={() => void copyValue(format.value)}>
                  <PixelIcon name="copy" />
                </IconButton>
              </div>
            ))}
            <div>
              <Button onClick={() => setColor(randomHexColor())}>
                <PixelIcon name="refresh" /> {t('random')}
              </Button>
            </div>
          </div>
        </div>

        <Text className="site-muted">{t('tip')}</Text>
      </div>
    </Window>
  );
}
