'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import type { ChangeEvent, ReactElement } from 'react';
import jsQR from 'jsqr';
import { useTranslations } from 'next-intl';
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogClose,
  DialogContent,
  DialogTrigger,
  Field,
  Heading,
  PixelIcon,
  Select,
  Text,
  Window,
} from '@chocorot/lcdesign';
import { QRCanvas } from './QRCanvas';
import type { QRCanvasHandle } from './QRCanvas';

interface QRVersion {
  id: number;
  size: number;
}

const QR_VERSIONS: readonly QRVersion[] = [
  { id: 1, size: 21 },
  { id: 2, size: 25 },
  { id: 3, size: 29 },
];

export function QArtScanner(): ReactElement {
  const t = useTranslations('Apps.QArtScanner');
  const [version, setVersion] = useState<QRVersion>(QR_VERSIONS[0]);
  const [scanResult, setScanResult] = useState<string | null>(null);
  
  const canvasRef = useRef<QRCanvasHandle>(null);
  
  // Throttle state
  const lastImageData = useRef<ImageData | null>(null);
  const lastScanTime = useRef<number>(0);
  const scanTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const performScan = useCallback(() => {
    if (!lastImageData.current) return;
    
    const imageData = lastImageData.current;
    try {
      const code = jsQR(imageData.data, imageData.width, imageData.height);
      setScanResult(code?.data || null);
    } catch (err) {
      console.error('QR Scan error:', err);
      setScanResult(null);
    }
    
    lastScanTime.current = Date.now();
    if (scanTimer.current) {
      clearTimeout(scanTimer.current);
      scanTimer.current = null;
    }
  }, []);

  const handleDataChange = useCallback((imageData: ImageData) => {
    lastImageData.current = imageData;
    const now = Date.now();
    const timeSinceLastScan = now - lastScanTime.current;

    if (timeSinceLastScan >= 500) {
      performScan();
    } else if (!scanTimer.current) {
      scanTimer.current = setTimeout(performScan, 500 - timeSinceLastScan);
    }
  }, [performScan]);

  const handleExport = (): void => {
    const filename = `q-art-version-${version.id}-${scanResult || 'unscanned'}.png`;
    canvasRef.current?.exportImage(filename);
  };

  const handleReset = (): void => {
    canvasRef.current?.clear();
    setScanResult(null);
  };

  const selectVersion = (id: string): void => {
    const next = QR_VERSIONS.find((candidate) => String(candidate.id) === id);
    if (!next) return;
    setVersion(next);
    setScanResult(null);
    lastImageData.current = null;
  };

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (scanTimer.current) clearTimeout(scanTimer.current);
    };
  }, []);

  return (
    <Window title={t('title')}>
      <div className="flex flex-col gap-5 md:gap-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <Text className="site-muted">{t('subtitle')}</Text>
          <div className="flex flex-wrap items-center gap-2">
            <Button onClick={handleExport} className="site-touch">
              <PixelIcon name="download" /> {t('export_image')}
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="ghost" className="site-touch">
                  <PixelIcon name="trash" /> {t('clear_canvas')}
                </Button>
              </DialogTrigger>
              <DialogContent title={t('clear_confirm_title')} description={t('clear_confirm_desc')}>
                <DialogActions>
                  <DialogClose asChild>
                    <Button>{t('cancel')}</Button>
                  </DialogClose>
                  <DialogClose asChild>
                    <Button variant="primary" isDefault onClick={handleReset}>
                      {t('confirm')}
                    </Button>
                  </DialogClose>
                </DialogActions>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="self-start">
          <Field label={t('version_picker')}>
            <Select
              value={String(version.id)}
              onChange={(event: ChangeEvent<HTMLSelectElement>) => selectVersion(event.currentTarget.value)}
              className="site-touch"
            >
              {QR_VERSIONS.map((option) => (
                <option key={option.id} value={String(option.id)}>
                  {t('version', { number: option.id })}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
          <QRCanvas ref={canvasRef} key={version.id} size={version.size} onDataChange={handleDataChange} />

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <Heading level={3}>{t('scan_status')}</Heading>
              {scanResult ? (
                <Alert title={t('match_found')}>
                  <Text className="break-all">{scanResult}</Text>
                </Alert>
              ) : (
                <Alert variant="warning" title={t('waiting')}>
                  <Text>{t('not_detected')}</Text>
                </Alert>
              )}
            </div>
            <Alert title={t('tips_title')}>
              <Text>{t('tips_content')}</Text>
            </Alert>
          </div>
        </div>
      </div>
    </Window>
  );
}
