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

  const minorPathBuilder = Skia.PathBuilder.Make();
  for (let x = 0; x <= width; x += minorStep) {
    minorPathBuilder.moveTo(x, 0);
    minorPathBuilder.lineTo(x, height);
  }
  for (let y = 0; y <= height; y += minorStep) {
    minorPathBuilder.moveTo(0, y);
    minorPathBuilder.lineTo(width, y);
  }
  const minorPath = minorPathBuilder.build();

  const majorPathBuilder = Skia.PathBuilder.Make();
  for (let x = 0; x <= width; x += majorStep) {
    majorPathBuilder.moveTo(x, 0);
    majorPathBuilder.lineTo(x, height);
  }
  for (let y = 0; y <= height; y += majorStep) {
    majorPathBuilder.moveTo(0, y);
    majorPathBuilder.lineTo(width, y);
  }
  const majorPath = majorPathBuilder.build();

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
