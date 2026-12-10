// Sauvage at Home: one DIY recipe, written to /output/entry.txt.
// An original inspired-by formula built from the scent's public notes
// (Calabrian bergamot; Sichuan pepper, lavender, star anise; ambroxan,
// vanilla), with proportions, mixing order, maceration, dilution and
// safety notes. Gate: 1 to 1000 characters.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe = `Sauvage at home (inspired-by, not the commercial formula).
Materials: perfumer's alcohol (or 190-proof ethanol), Calabrian bergamot oil, Sichuan pepper oil, lavender oil, star anise oil, ambroxan (or Ambrox Super), vanilla absolute, dark glass bottle.
Blend in drops: bergamot 40, Sichuan pepper 6, lavender 14, star anise 4, ambroxan 30, vanilla 6. Add heaviest first (ambroxan, vanilla), then lavender, pepper, anise, and bergamot last; swirl and rest 48 hours.
Dilute to about 15% concentrate: for 100 drops of blend, add roughly 12 ml alcohol. Macerate sealed, in the dark, 3 weeks, shaking weekly; the pepper softens and the ambroxan blooms.
Safety: patch-test first, keep off broken skin and away from eyes, flammable until dry. Bergamot can photosensitize skin in sun, so prefer FCF (furocoumarin-free) bergamot for daytime wear.
Wear: two sprays on pulse points, not rubbed in; expect 6-8 hours, loudest in the first hour, then a clean ambroxan dry-down.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), recipe + '\n');
console.log(join(outDir, 'entry.txt'));
