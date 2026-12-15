import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `A FACE (verbatim): Mara Venn,32,long oval face,high cheekbones,low straight thick brows,deep-set almond hazel eyes 1 eye-width apart,narrow nose+bridge bump,fuller lower lip,chin cleft,mole left jaw,olive fine-pore skin,centre-part black jaw bob tucked back.
B STYLE/LIGHT (verbatim): 35mm editorial photo,fine grain;teal/rust/cream/brown only;soft 5600K key camera-left 45°,3200K rim right edge,low-contrast lifted shadows,no neon.
USE: A+B + SCENE={place/action} POSE={3/4,chin level} WEAR={rust crewneck} CAM={85mm eye-level waist-up};edit {} only;no lookalike/filter/plastic skin/new hair/extra fingers.
MARA x3 (A+B fixed): 1) rainy bookshop,cream novel. 2) rooftop herbs,watering basil;WEAR=teal overshirt;POSE=turned to camera;CAM=50mm. 3) night train,notebook;WEAR=brown coat+rust scarf;POSE=seated.
Reuse: swap A (6+ marks),never B.
CHECK (NO=fail;reroll 1 slot): mole+cleft seen? eyes/brows/nose bump same? bob/part same? key left,rim right? no palette creep? pores,5-finger hands?`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote entry.txt (${entry.length + 1} chars)`);
