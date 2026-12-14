// Prints one reusable AI image formula that locks a face across scenes.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = `ONE FORMULA, SAME FACE — paste, fill the [slots], never edit the lock.

THE LOCK (identical in every generation, word for word):
"Photorealistic portrait of [NAME], a [age]-year-old [heritage] [woman/man] with [face shape], [eye colour + shape], [brow shape], [nose], [lip shape], [one permanent mark: mole/scar/freckles + exact location], [hair colour, texture, length, parting], [skin tone + finish]. Same person, same face, same proportions in every image. Shot on 85mm lens, f/2.8, soft diffused key light from camera-left at 45 degrees, gentle fill, warm-neutral colour grade, shallow depth of field, natural skin texture, no beauty filter."

THE ONLY THING YOU CHANGE PER IMAGE:
"Scene: [location]. Wearing: [outfit]. Doing: [action]. Expression: [one emotion]. Framing: [close-up / waist-up / full body]."

NEGATIVE (if your tool takes one):
different person, changed face, younger, older, different hair, extra mole, airbrushed skin, plastic skin, distorted eyes, asymmetric eyes, changed eye colour, cartoon, illustration

WORKFLOW THAT MAKES IT HOLD:
1. Generate scene 1. Pick the frame where the face is clearest — that is your anchor.
2. Feed the anchor back as the reference/character image for every later scene (same seed too, if offered).
3. Change ONLY the Scene line. If you touch the Lock, you have started a new person.
4. Keep framing within one step of the anchor (close-up to waist-up); jumping to full body is where faces drift first.

EXAMPLE — MAYA, SAME FACE, THREE SCENES:
Lock: "Photorealistic portrait of Maya, a 29-year-old Indonesian woman with an oval face, dark brown almond eyes, straight soft brows, a small straight nose, full natural lips, a tiny mole below her left eye, long black wavy hair parted in the middle, warm tan skin with a natural matte finish. Same person, same face, same proportions in every image. Shot on 85mm lens, f/2.8, soft diffused key light from camera-left at 45 degrees, gentle fill, warm-neutral colour grade, shallow depth of field, natural skin texture, no beauty filter."
Scene 1: "Scene: a sunlit Jakarta cafe. Wearing: a cream linen shirt. Doing: holding a coffee cup with both hands. Expression: relaxed half-smile. Framing: waist-up."
Scene 2: "Scene: a rainy train platform at dusk. Wearing: a dark green raincoat. Doing: looking up at the departure board. Expression: quietly hopeful. Framing: waist-up."
Scene 3: "Scene: a rooftop garden at golden hour. Wearing: a rust-red knit sweater. Doing: watering a monstera. Expression: laughing at something off-camera. Framing: close-up."

60-SECOND CHECK BEFORE YOU KEEP A FRAME:
[ ] Likeness drift — mole/mark in the exact spot? Eye shape and spacing unchanged? Jaw and cheekbones the same width?
[ ] Light mismatch — key light still soft, from camera-left, same warmth? No hard noon shadows sneaking in?
[ ] Palette creep — skin tone and hair colour identical to the anchor, not a shade lighter or redder?
[ ] Hair lock — same parting, length and texture, even if the outfit changed?
Fail any box: regenerate that scene only. Never "fix" it by editing the Lock.
Rule of thumb: the Lock is the person, the Scene line is the day. People don't change; days do.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry);
console.log(entry);
