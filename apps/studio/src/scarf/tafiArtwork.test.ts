import { describe, expect, it } from 'vitest';
import compactSource from '../../../../designs/tafi-organic/Tafi-214.kniterate-studio.json?raw';
import fullSource from '../../../../designs/tafi-organic/Tafi-full.kniterate-studio.json?raw';
import tileSource from '../../../../designs/tafi-organic/repeat-tiles.json?raw';
import { parseTriangleProject } from './triangleProjectFile';

type Origin = [number, number];
type Tile = { bitmap: string[]; origins: Origin[]; mirroredOrigins: Origin[] };
const tiles: { sizes: Record<'214' | 'full', Record<string, Tile>> } = JSON.parse(tileSource);

describe('Tafi repeated motifs', () => {
  for (const [size, source] of [['214', compactSource], ['full', fullSource]] as const) {
    it(`matches the repeat tiles in the saved ${size} chart, including their openings`, () => {
      const file = JSON.parse(source);
      const { cells, plan } = parseTriangleProject(file);
      const seen = new Set<number>();
      let placements = 0;
      for (const [name, tile] of Object.entries(tiles.sizes[size])) {
        for (const mirrored of [false, true]) {
          const bitmap = mirrored ? tile.bitmap.map(row => [...row].reverse().join('')) : tile.bitmap;
          for (const [x, y] of mirrored ? tile.mirroredOrigins : tile.origins) {
            placements++;
            bitmap.forEach((row, dy) => [...row].forEach((mark, dx) => {
              const course = x + dx;
              const needle = y + dy;
              const width = plan.widths[course];
              if (mark === ' ' || width === undefined || needle < file.reservedEdgeColumns ||
                  needle >= width - file.reservedEdgeColumns) return;
              if (cells[course]?.[needle] !== Number(mark === '#')) {
                throw new Error(`${name} at course ${course}, needle ${needle} differs from its tile`);
              }
              if (mark === '#') {
                const key = course * plan.columns + needle;
                if (seen.has(key)) throw new Error(`Two repeats overlap at course ${course}, needle ${needle}`);
                seen.add(key);
              }
            }));
          }
        }
      }
      expect(placements).toBe(399);
    });
  }
});
