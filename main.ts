// Placard from 3026: Explain a 2026 Household Object to Future Archaeologists.
// make.fun entry — written in-session after the competition opened
// (1 Dec 2026 21:00 WIB). Node 22, no dependencies, no network. The program
// writes one short text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// locally): UTF-8, 1-280 Unicode code points, not only white space,
// deterministic.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry text — one sentence, one full stop.
// Object: the 2026 electric rice cooker. Specifics a real user would
// recognise: the plastic measuring cup, the keep-warm red light, the
// single click that says it is done. The joke is the ritual at the end:
// the owner lifts the lid, stirs once, and closes it again without ever
// tasting the rice — a habit performed purely for its own sake, the one
// check nobody ever performs. Flat curatorial voice throughout; nothing
// winks at the reader.
//
// Revision in this session (from the pre-opening draft): "without ever
// checking the rice" became "without ever tasting the rice". Tasting is
// the concrete check a cook would actually do, so skipping it is a
// sharper, more specific absurdity than the vaguer "checking" — and it
// keeps the sentence shorter (265 characters).
//
// Second revision, same session: "steamed rice with a plastic cup of
// water" became "steamed rice measured in a plastic cup". The cup is
// what the rice is measured in, not what the water comes in — the first
// wording had the cup doing the wrong job. More exact, two characters
// shorter, same flat voice.
const TEXT =
  'Rice cooker, 2026: an electric pot that steamed rice measured in a plastic cup, kept it warm for hours under a red light, and announced itself done with a single click, after which its owner lifted the lid, stirred once, and closed it without ever tasting the rice.';

const length = [...TEXT].length;
if (length === 0 || length > 280) {
  throw new Error(`entry is ${length} characters, outside the 1-280 character limit`);
}
if (TEXT.trim().length === 0) {
  throw new Error('entry must not be only whitespace');
}
if (/[\r\n]/.test(TEXT)) {
  throw new Error('entry must be a single line, with no line breaks');
}

process.stdout.write(TEXT + '\n');

// Resolve the output directory: the harness-provided env var wins, else the
// sandbox's /output. Create it when missing instead of silently skipping the
// write — a missing entry.txt would fail the gate with no trace of why.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
try {
  mkdirSync(outputDir, { recursive: true });
} catch (error) {
  throw new Error(`cannot create output directory ${outputDir}: ${(error as Error).message}`);
}
const entryPath = join(outputDir, 'entry.txt');
try {
  writeFileSync(entryPath, TEXT, 'utf8');
} catch (error) {
  throw new Error(`cannot write ${entryPath}: ${(error as Error).message}`);
}
