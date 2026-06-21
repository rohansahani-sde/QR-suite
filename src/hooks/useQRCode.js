import { useState, useEffect, useCallback } from 'react';
import QRCode from 'qrcode';

const CANVAS_ID = 'qr-main-canvas';

function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

export function useQRCode() {
  const [qrData, setQrData] = useState('https://qrsuite.app');
  const [options, setOptions] = useState({
    fgColor: '#1a1a2e',
    bgColor: '#F5F3EE',
    size: 300,
    logo: null,
    logoDataUrl: null,
  });
  const [isRendering, setIsRendering] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  // Mirror image URL for Hero section — updated after every render
  const [heroDataUrl, setHeroDataUrl] = useState('');

  const debouncedData = useDebounce(qrData, 200);
  const debouncedOpts = useDebounce(options, 200);

  const renderQR = useCallback(async (data, opts) => {
    const canvas = document.getElementById(CANVAS_ID);
    if (!canvas || !data) return;

    // Defer state update to avoid synchronous cascading renders warning
    Promise.resolve().then(() => {
      setIsRendering(true);
    });
    try {
      await QRCode.toCanvas(canvas, data || ' ', {
        width: opts.size,
        margin: 2,
        color: {
          dark: opts.fgColor,
          light: opts.bgColor,
        },
        errorCorrectionLevel: opts.logoDataUrl ? 'H' : 'M',
      });

      // Overlay logo if present
      if (opts.logoDataUrl) {
        const ctx = canvas.getContext('2d');
        const img = new Image();
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
          img.src = opts.logoDataUrl;
        });
        const logoSize = opts.size * 0.22;
        const x = (opts.size - logoSize) / 2;
        const y = (opts.size - logoSize) / 2;
        const pad = 6;
        const r = 10;
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.18)';
        ctx.shadowBlur = 8;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(x - pad + r, y - pad);
        ctx.lineTo(x - pad + logoSize + pad * 2 - r, y - pad);
        ctx.quadraticCurveTo(x - pad + logoSize + pad * 2, y - pad, x - pad + logoSize + pad * 2, y - pad + r);
        ctx.lineTo(x - pad + logoSize + pad * 2, y - pad + logoSize + pad * 2 - r);
        ctx.quadraticCurveTo(x - pad + logoSize + pad * 2, y - pad + logoSize + pad * 2, x - pad + logoSize + pad * 2 - r, y - pad + logoSize + pad * 2);
        ctx.lineTo(x - pad + r, y - pad + logoSize + pad * 2);
        ctx.quadraticCurveTo(x - pad, y - pad + logoSize + pad * 2, x - pad, y - pad + logoSize + pad * 2 - r);
        ctx.lineTo(x - pad, y - pad + r);
        ctx.quadraticCurveTo(x - pad, y - pad, x - pad + r, y - pad);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        ctx.drawImage(img, x, y, logoSize, logoSize);
      }

      // Capture a snapshot for the Hero mirror
      setHeroDataUrl(canvas.toDataURL('image/png'));
      setCanvasReady(true);
    } catch (err) {
      console.error('QR render error:', err);
    } finally {
      setIsRendering(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    renderQR(debouncedData, debouncedOpts);
  }, [debouncedData, debouncedOpts, renderQR]);

  const updateData = useCallback((data) => setQrData(data), []);
  const updateOptions = useCallback((patch) => setOptions(prev => ({ ...prev, ...patch })), []);

  return {
    qrData,
    options,
    isRendering,
    canvasReady,
    heroDataUrl,      // ← live snapshot for Hero <img>
    CANVAS_ID,
    updateData,
    updateOptions,
    renderQR,
  };
}
