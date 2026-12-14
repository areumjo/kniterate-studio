import { describe, expect, it } from 'vitest';
import approved from '../../../../designs/tafi-organic/Tafi-Fleur-214.kniterate-studio.json?raw';
import second from '../../../../designs/tafi-organic/Tafi-Fleur-II-214.kniterate-studio.json?raw';
import third from '../../../../designs/tafi-organic/Tafi-Fleur-III-214.kniterate-studio.json?raw';
import fineSource from '../../../../designs/tafi-organic/fleur-iii-motifs.json?raw';
import tileSource from '../../../../designs/tafi-organic/fleur-ii-tiles.json?raw';
import { parseTriangleProject } from './triangleProjectFile';

type Origin = [number, number];
type Tile = { bitmap: string[]; origins: Origin[]; mirroredOrigins: Origin[] };
const base: Record<string, Tile> = JSON.parse(tileSource);
const fine: Record<string, string[]> = JSON.parse(fineSource);
const fleur = parseTriangleProject(JSON.parse(approved));

// The finer version replaces only the small motifs, reusing every origin.
const fineTiles = { ...base };
for (const [key, bitmap] of Object.entries(fine)) {
  fineTiles[key] = { ...base[key]!, bitmap };
}

describe.each([
  ['Fleur II', second, base],
  ['Fleur III', third, fineTiles],
] as const)('%s artwork', (_, source, tiles) => {
  const { plan, cells } = parseTriangleProject(JSON.parse(source));

  it('keeps the approved outline, gauge, palette, locket, paisleys and monogram', () => {
    const settings = (source: string) => {
      const data = JSON.parse(source);
      delete data.title;
      delete data.chart.cells;
      return data;
    };
    expect(settings(source)).toEqual(settings(approved));
    expect(plan.widths).toEqual(fleur.plan.widths);
    expect(plan).toMatchObject({ columns: 214, rows: 663, endColumns: 3 });
    for (let x = 0; x < plan.rows; x++) {
      const start = x >= 292 && x <= 370 ? 113 : 148;
      expect(cells[x]!.slice(start)).toEqual(fleur.cells[x]!.slice(start));
    }
    for (let x = 328; x <= 334; x++) expect(cells[x]!.slice(191, 193)).toEqual([1, 1]);
  });

  it('reconstructs every stitch from intact, separated repeats inside the edge reserves', () => {
    const built = cells.map(row => row.map(() => 0 as number));
    const ground: Origin[] = [];
    let count = 0;
    for (const [name, tile] of Object.entries(tiles)) {
      if (tile.mirroredOrigins.length && !name.startsWith('Field seed')) {
        expect(tile.mirroredOrigins, name).toEqual(
          tile.origins.map(([x, y]) => [plan.rows - x - tile.bitmap[0]!.length, y]),
        );
      }
      for (const mirror of [false, true]) {
        for (const [x, y] of mirror ? tile.mirroredOrigins : tile.origins) {
          count++;
          tile.bitmap.forEach((line, dy) => {
            const row = mirror ? [...line].reverse() : [...line];
            row.forEach((mark, dx) => {
              const course = x + dx, needle = y + dy;
              if (mark === '.') ground.push([course, needle]);
              if (mark !== '#') return;
              if (needle < 2 || needle >= (plan.widths[course] ?? 0) - 2 || built[course]![needle]) {
                throw new Error(`${name} clipped or overlapped at ${course}, ${needle}`);
              }
              built[course]![needle] = 1;
            });
          });
        }
      }
    }
    expect(count).toBe(409);
    expect(ground.filter(([x, y]) => built[x]?.[y])).toEqual([]);
    expect(built).toEqual(cells);
  });

  it('avoids single-stitch specks and pinholes, even in tilted crowns', () => {
    const faults: Origin[] = [];
    for (let x = 1; x < plan.rows - 1; x++) {
      for (let y = 2; y < plan.widths[x]! - 2; y++) {
        const neighbours = [cells[x - 1]!, cells[x]!, cells[x + 1]!];
        const isolated = neighbours.every(row => !row[y - 1] && !row[y + 1] && (row === cells[x] || !row[y]));
        const closed = cells[x - 1]![y] && cells[x + 1]![y] && cells[x]![y - 1] && cells[x]![y + 1];
        if (cells[x]![y] ? isolated : closed) faults.push([x, y]);
      }
    }
    expect(faults).toEqual([]);
  });
});

it('lightens only the small motifs without shifting or closing the seed centres', () => {
  for (const [name, bitmap] of Object.entries(fine)) {
    expect(name).toMatch(/^(Field seed (27|43|65)|Field spark|Top seed|Leaf -?\d+|Arc crosses|Centre cross)$/);
    const original = base[name]!.bitmap;
    expect(bitmap.map(row => row.length)).toEqual(original.map(row => row.length));
    const weight = (rows: string[]) => rows.join('').split('#').length - 1;
    expect(weight(bitmap)).toBeLessThan(weight(original));
    if (name.startsWith('Field seed')) {
      const x = Math.floor(bitmap[0]!.length / 2);
      const y = Math.floor(bitmap.length / 2);
      expect(bitmap.slice(y-1, y+2).map(row => row.slice(x-1, x+2)))
        .toEqual(['#.#', '...', '#.#']);
    }
  }
});
