import React from 'react';
import { Path, Skia } from '@shopify/react-native-skia';

interface ECGGridProps {
  width: number;
  height: number;
}

/**
 * ECGGrid Component
 * Renders a standard medical ECG grid with major (5mm) and minor (1mm) lines.
 */
export const ECGGrid = ({ width, height }: ECGGridProps) => {
  const minorStep = 10;
  const majorStep = 50;

  const minorPath = Skia.Path.Make();
  for (let x = 0; x <= width; x += minorStep) {
    minorPath.moveTo(x, 0);
    minorPath.lineTo(x, height);
  }
  for (let y = 0; y <= height; y += minorStep) {
    minorPath.moveTo(0, y);
    minorPath.lineTo(width, y);
  }

  const majorPath = Skia.Path.Make();
  for (let x = 0; x <= width; x += majorStep) {
    majorPath.moveTo(x, 0);
    majorPath.lineTo(x, height);
  }
  for (let y = 0; y <= height; y += majorStep) {
    majorPath.moveTo(0, y);
    majorPath.lineTo(width, y);
  }

  return (
    <>
      <Path
        path={minorPath}
        style="stroke"
        strokeWidth={1}
        color="#f8fafc"
      />
      <Path
        path={majorPath}
        style="stroke"
        strokeWidth={1.5}
        color="#f1f5f9"
      />
    </>
  );
};
