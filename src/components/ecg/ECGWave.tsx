import React, { useMemo } from 'react';
import { Path, Skia, LinearGradient, vec } from '@shopify/react-native-skia';

interface ECGWaveProps {
  buffer: number[];
  width: number;
  height: number;
}

/**
 * ECGWave Component
 * Renders the actual scrolling heart trace using hardware-accelerated Skia.
 */
export const ECGWave = ({ buffer, width, height }: ECGWaveProps) => {
  const centerY = height / 2;
  const scaleY = 60; // Voltage to Pixel scaling

  const path = useMemo(() => {
    const skPath = Skia.Path.Make();
    if (buffer.length === 0) return skPath;

    const stepX = width / (buffer.length - 1);

    skPath.moveTo(0, centerY - (buffer[0] || 0) * scaleY);

    for (let i = 1; i < buffer.length; i++) {
      skPath.lineTo(i * stepX, centerY - (buffer[i] || 0) * scaleY);
    }

    return skPath;
  }, [buffer, width, centerY]);

  return (
    <Path
      path={path}
      style="stroke"
      strokeWidth={2.5}
      strokeJoin="round"
      strokeCap="round"
    >
      <LinearGradient
        start={vec(0, 0)}
        end={vec(width, 0)}
        colors={['#ef4444', '#f87171', '#ef4444']}
      />
    </Path>
  );
};
