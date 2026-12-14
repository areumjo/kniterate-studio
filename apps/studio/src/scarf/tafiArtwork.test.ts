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
    it(`mirrors the ${size} border around the centre course`, () => {
      const { plan } = parseTriangleProject(JSON.parse(source));
      const motifs = tiles.sizes[size];
      expect(motifs['Slope diamonds']?.origins).toHaveLength(22);
      expect(motifs['Hem bar']?.origins).toHaveLength(82);
      const leaves = Object.entries(motifs).filter(([name]) => /^Leaf -?\d+$/.test(name));
      expect(leaves.flatMap(([, tile]) => tile.origins)).toHaveLength(17);
      for (const [name, tile] of Object.entries(motifs)) {
        // The scattered seeds turn independently. Single motifs sit on the axis.
        if (name.startsWith('Field seed') || tile.origins.length + tile.mirroredOrigins.length === 1) continue;
        const width = tile.bitmap[0]!.length;
        const reflected = tile.origins.map(([x, y]) => [plan.rows - x - width, y]);
        expect(tile.mirroredOrigins, name).toEqual(reflected);
      }
    });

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
              if (mark === ' ') return;
              if (width === undefined || needle < file.reservedEdgeColumns || needle >= width - file.reservedEdgeColumns) {
                // Only these motifs intentionally run into the straight top edge.
                if (mark === '#' && !(needle < file.reservedEdgeColumns &&
                  ['Upper petals', 'Top seed', 'Tie blossom'].includes(name))) {
                  throw new Error(`${name} clipped at course ${course}, needle ${needle}`);
                }
                return;
              }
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
      expect(placements).toBe(409);
    });
  }
});
