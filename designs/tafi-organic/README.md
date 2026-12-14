# Fleur · Reversible scarf journal

**14 December 2026** · [Fleur II](Tafi-Fleur-II-214.kniterate-studio.json) is the selected artwork. [Fleur III](Tafi-Fleur-III-214.kniterate-studio.json) remains available for comparison and [Fleur](Tafi-Fleur-214.kniterate-studio.json) is the starting point. These are editable charts. Machine shaping and the finished cashmere result remain unverified.

[Open Fleur II in Studio](http://127.0.0.1:5173/?design=tafi-organic&size=214&edition=fleur-ii&theme=light) · [See both faces](previews/Fleur-II-faces.png) · [Compare the seeds](http://127.0.0.1:5173/?design=tafi-organic&size=214&edition=fleur-iii&view=compare&detail=seeds&theme=light) · [Original Tafi chart](Tafi-214.kniterate-studio.json)

## 14 December 2026 · Keep Fleur II

The operator preferred Fleur II after the side-by-side review. Keep its double seeds, garland leaves and small crosses together. No stitches changed in the selected file. This was a visual decision in Studio. Neither edition has been knitted.

**Lesson for the next chart.** Fleur III removed about 22% of the contrast stitches in the seeds and 25% in the leaves. Try adding weight at individual bends while keeping the spaces inside each curl open. Judge the whole repeat on both faces as well as the enlarged motif.

In Studio, choose **Scarf → Compare designs → Fleur III** and then **Side by side**. The previous edition appears on the left at the same scale. Select **Seeds** or **Garland** for a closer look. Save pixel edits before switching editions.

## 13 December 2026 · Fleur III

The final pass makes the small motifs quieter so the flower and monogram at the point stand out. All 409 placements remain fixed. The paired paisleys, floral centre, A with the two-row crossbar, outer diamonds, edge trim and shaping are unchanged from Fleur II.

![Whole motifs at matched scales, Fleur II on the left and Fleur III on the right](previews/Fleur-II-vs-III.png)

| Motif | Fleur II | Fleur III |
| --- | ---: | ---: |
| Contrast cells across 11 double seeds | 1,418 | 1,102 |
| Contrast cells across 34 garland leaves | 1,384 | 1,036 |
| Contrast cells per small cross | 11 | 5 |

The five-cell opening remains at the centre of each double seed. At this gauge, keeping more weight at the bends made the two lobes easier to read in the chart. Use the [fine motif bitmaps](fleur-iii-motifs.json) with the same [placements](fleur-ii-tiles.json). The comparison above isolates complete motifs. Studio shows the surrounding stitches too. The counts describe colour distribution, not yarn savings. Check the fine diagonal lines on a washed sample before judging how the cashmere holds them.

## Decisions to carry forward

| Decision | What led to it | What to check next |
| --- | --- | --- |
| Keep the three-column tips and joined sides. | Two columns knitted, but the tip looked fragile. The operator picked the joined edge. [Tip and edge samples](../../docs/physical-trials/2026-11-22/joined-paisley-and-tip/README.md) | Inspect both faces and the last loop at each tip. |
| Keep the centre flower, paired paisleys, slope diamonds and serif A together. | Two small loops between the paisleys read as eyes. A flower gives the pair a common stem. A centred A stays legible when the scarf is turned over. | Check the opening above the two-row crossbar after washing. |
| Use one-stitch outlines and two-stitch accents selectively. | Thin stems keep air between leaves. The bends of the paisleys and the letter need weight. The earlier physical A with a single-row bar looked thin. | Look at the ecru and espresso faces at arm’s length before zooming. |
| Repeat a master motif at each angle. | Resampling each copy moved dots, thickened one side of a curve and closed small gaps. The final grid uses identical copies or reflections at a given angle. | Check open spaces as well as coloured stitches. A single empty cell can be as distracting as a stray stitch. |
| Draw in the measured proportions. | In worn orientation, a course runs across the image and a needle position down it. One cell is about 1.67 mm wide and 2.29 mm high. Square pixels distort circles. | Use the relaxed, finished gauge when the yarn or finish changes. |

## 13 December 2026 · Fleur II

The brief is to go beyond the [Tafi reference](https://www.kujten.com/en-us/products/bandana-tafi-beige-organic-2) while preserving the choice of Fleur. I kept the quiet centre and moved the new detail to the places that show when tied.

![Fleur and Fleur II at identical scales, showing the neckline, ties and garland](previews/Fleur-II-comparison.png)

- **Neckline.** Seven alternating open and solid petals echo the pendant. Eleven double seeds use three angles. Each pair has a five-cell opening between the lobes and two separate accents.
- **Ties.** A complete six-petal rosette fits inside each end. Repeated curls and little leaf sprays take the place of the thin forked outlines.
- **Garland.** Redrawn crowns keep two open leaves even where the band turns. The first pass crowded the shoulder, touched a slope diamond and left a pinhole. The revised stitches separate the motifs.
- **Point.** The approved centre, A, 22 diamonds per slope and running edge stay in place. The narrow trim is chart colourwork. Fringe would be a separate finish.

**Studio checks.** The [repeat map](fleur-ii-tiles.json) records every motif including the centre and A. Each origin is a zero-based course and needle offset. A hash marks contrast, a period reserves clear ground and a space leaves the cell unconstrained. The [test](../../apps/studio/src/scarf/fleurArtwork.test.ts) rebuilds the entire chart from 409 placements and checks overlap, clipping, single-cell holes, stray marks and the two reserved columns on each edge. From the Studio repository root, run `pnpm --dir apps/studio exec vitest run src/scarf/fleurArtwork.test.ts src/scarf/tafiArtwork.test.ts`.

## Knitting evidence and open questions

**Gauge.** One end of 3/28 cashmere per colour, stitch size 6. The operator measured the **whole** 48-stitch × 30-course section at 11 × 5 cm. The 10 g weighing included both cashmere panels together, excluding waste. Treat it as a rough planning reference. [Two-setting test](../fig-camel/cashmere-3-28-sizes-6-5/instructions.md)

| At that gauge | Fig/Camel · knitted | Fleur and Fleur II · proposed |
| --- | --- | --- |
| Body | 846 courses, 3 → 214 → 3 | 663 courses, 3 → 214 → 3 |
| Predicted long edge × depth | 141 × 49 cm | 110.5 × 49 cm |
| Planned one-based needles | 20–22 at start, 20–233 at widest | Same body placement |
| Widening | One increase every two courses | 211 increases, with 90 consecutive-course pairs |
| Turn | Two courses at 214 | One course at 214 |

**The same maximum width does not establish a working shaping sequence.** Fleur first grows from 3 to 4 on the second course. Of the 210 intervals between successive increases, 90 are one course and 120 are two. The approved supported split needs a second course to complete. Preserve that recipe unless a separate trial establishes a new one. To use the existing cadence, recompose the artwork for the 846-course outline and keep the motifs at their physical size. A horizontal stretch would flatten the flowers. The deeper reference proportions remain a separate shaping question.

**Physical follow-up.** Compare the Fleur II and Fleur III central seeds at the same angle in a single straight, two-colour sample. Keep the yarn, stitch size and finishing identical. Photograph both faces with a ruler before and after washing and drying flat. Record whether the centre opening stays visible, the two lobes read separately and the satellites stay distinct. This sample answers the artwork question only.

## Earlier trials

- **23 November 2026.** The [Fig/Camel full run](../fig-camel/README.md) completed in 3 h 51 min from the corrected 1:25 pm start to 5:16 pm, including interruptions. Two feeder breaks were reported. Cause and exact passes remain unknown. Keep the joined C4 increase and the preferred C3 decrease edge followed by C4 as the physical baseline. The 398-pass samples differed in the A crossbar despite identical pass counts.
- **22 November 2026.** The joined paisley was preferred. Two columns worked but three were chosen for the ends. On the earlier Fig/Camel field, nine rows gave more room than eleven. Keep motif count specific to the design.
- **14 November 2026.** The [234-pass colour-preserving increase](../../docs/development-trials/2026-11-14/colour-preserving-increase/operator-feedback.md) looked worse in use. A successful software replay could not confirm physical loop capture. Keep that experiment separate.
- **SD handoff.** A new file in a subfolder once left the older root program active. For a machine trial, read the root `command.kc` back from the card, compare bytes and SHA-256 with the intended export, and record the pass count and a distinguishing chart feature. Pass count alone missed the A change.

## Next journal entry

Append a dated entry after each decision or trial. Preserve the approved file and link the candidate.

| Record | Include |
| --- | --- |
| Question and change | One difference being tested, with links to the two charts |
| Evidence | Chart check, operator observation or physical measurement, with face, orientation and photos |
| For a knit | Yarn, gauge, settings, program hash, SD readback, elapsed time and stopped passes |
| Result | What improved, what failed, what remains uncertain and which version to keep |
