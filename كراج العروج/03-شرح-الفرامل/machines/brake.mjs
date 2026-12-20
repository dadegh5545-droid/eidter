// فرامل ديسك على منصة عرض: ديسك أفقي على عمود ← كاليبر على حافته (غلافه العلوي خطوط شفافة عشان البستم والفحمة يبينون)
// ← ليّة زيت ترتفع وتمشي لين الماستر (خزان صغير فوقه) ← دواسة يرسمها المحرّك.
// اللي يتحرك (الفحمات، البستم، الثقوب الدايرة، الدواسة، الزيت، الحرارة) يرسمه المشهد — هنا القوالب والإحداثيات.
// الحقائق: ../facts.md (ويكيبيديا Disc brake + Hydraulic brake).
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { k, collector, finish } from "./lib.mjs";
const HERE = dirname(fileURLToPath(import.meta.url));
const WIDTH = 1000, HEIGHT = 780;

const PLATE = { x: -140, y: -100, w: 270, d: 190, r: 8 };
const DISC = { c: [-6, 6], r: 74, z0: 44, z1: 52 };            // الديسك
const HUB = { r: 28, z1: 62 };
const POST = { r: 13 };
const CAL = { x0: 46, x1: 96, y0: -24, y1: 24 };              // الكاليبر على الحافة (+x)
const UP = { z0: 58, z1: 78 }, LOW = { z0: 22, z1: 38 };       // الغلاف العلوي والسفلي
const PAD = { x: 52, y: -19, w: 28, d: 38 };                    // الفحمة (فوق وتحت الديسك)
const PIST = { c: [66, 0], r: 11, z0: 61, z1: 74 };
const MC = { x: -128, y: 40, w: 44, d: 26 }, MC_Z = [16, 40], RES = { x: -124, y: 44, w: 22, d: 18 }, RES_Z = [40, 54];
const LINE = [[72, 15, 78], [72, 15, 86], [104, 15, 86], [104, 15, 6], [104, 80, 6], [-72, 80, 6], [-72, 53, 6], [-72, 53, 28], [-84, 53, 28]];   // الليّة: من الكاليبر تنزل للطاولة وتمشي للماستر
const PEDAL = { pivot: [-106, 74, 22], len: 58, foot: 16 };

const P = k.fitProjection([...k.boxCorners(PLATE, -17, 0), [DISC.c[0] - DISC.r, DISC.c[1], DISC.z1], [DISC.c[0], DISC.c[1] + DISC.r, DISC.z1], [104, 15, 90], [104, 84, 0], [-128, 140, 60], [CAL.x1, CAL.y1, UP.z1]], WIDTH, HEIGHT, { pad: 30, azimuth: 36, elevation: 30 });
const c = collector(P), { at } = c;
const [dx, dy] = DISC.c;

c.base(PLATE);
// الماستر + الخزان + نقطة الدواسة
c.solid(k.slabOf({ ...MC, r: 4 }, MC_Z[0], MC_Z[1] - MC_Z[0], P, 6, 1), { tone: "mid" });
c.line([24, 32].map((z) => k.sideSeam({ ...MC, r: 4 }, z, P)).join(""), "faint");
c.solid(k.slabOf({ ...RES, r: 4 }, RES_Z[0], RES_Z[1] - RES_Z[0], P, 6, 0.8), { tone: "lo" });
c.solid(k.cylinder(RES.x + RES.w / 2, RES.y + RES.d / 2, 5, RES_Z[1], 3, P, 20), { tone: "mid" });
c.solid(k.slabOf({ x: MC.x + 4, y: MC.y + 4, w: 30, d: 18, r: 2 }, 0, MC_Z[0], P, 3, 0.4), { tone: "lo" });   // حامل
// الليّة على الطاولة (تحت الديسك) — الجزء الطالع للكاليبر ينرسم قدّام
c.line(k.pathOf(LINE.slice(3).map(at)), "hi");
c.dots([at(LINE[LINE.length - 1])], 2.2, "hi");
// العمود والغلاف السفلي (تحت الديسك)
c.solid(k.cylinder(dx, dy, POST.r + 8, 0, 4, P, 32, 0.6), { tone: "mid" });
c.solid(k.cylinder(dx, dy, POST.r, 4, DISC.z0 - 4, P, 32), { tone: "mid" });
const calPlan = { x: CAL.x0, y: CAL.y0, w: CAL.x1 - CAL.x0, d: CAL.y1 - CAL.y0, r: 6 };
c.solid(k.slabOf({ x: CAL.x0 + 8, y: CAL.y0 + 6, w: 30, d: 36, r: 4 }, 0, LOW.z0, P, 4, 0.6), { tone: "lo" });   // حامل الكاليبر
c.solid(k.slabOf(calPlan, LOW.z0, LOW.z1 - LOW.z0, P, 6, 1), { tone: "mid", tag: "cal" });
// الديسك + الهَب (الثقوب والصواميل الدايرة يرسمها المشهد)
c.solid(k.cylinder(dx, dy, DISC.r, DISC.z0, DISC.z1 - DISC.z0, P, 72, 1), { tone: "hi", tag: "disc" });
c.line(k.ring(dx, dy, DISC.r - 26, DISC.z1, P, 72), "faint");
c.solid(k.cylinder(dx, dy, HUB.r, DISC.z1, HUB.z1 - DISC.z1, P, 48, 1), { tone: "mid" });
c.line(k.ring(dx, dy, 8, HUB.z1, P, 24), "lo");

// ── الوسط: الجسر الخارجي (برّا حافة الديسك) ──
c.use("mid");
c.solid(k.slabOf({ x: 84, y: CAL.y0, w: CAL.x1 - 84, d: CAL.y1 - CAL.y0, r: 4 }, LOW.z0, UP.z1 - LOW.z0, P, 4, 1), { tone: "mid", tag: "cal" });
c.line([LOW.z1 + 4, UP.z0 - 4].map((z) => k.sideSeam({ x: 84, y: CAL.y0, w: CAL.x1 - 84, d: CAL.y1 - CAL.y0, r: 4 }, z, P)).join(""), "faint");

// ── قدّام: الغلاف العلوي خطوط شفافة + الليّة ──
c.use("front");
c.line(k.planOutline(calPlan, UP.z1, P) + k.planOutline(calPlan, UP.z0, P), "mid");
c.line(k.corners(calPlan, 3).map(([x, y]) => k.rise([x, y], UP.z0, UP.z1, P)).join(""), "lo");
c.line(k.ring(PIST.c[0], PIST.c[1], PIST.r + 3, UP.z1, P, 28), "faint");          // فتحة البستم
c.line(k.pathOf(LINE.slice(0, 4).map(at)), "hi");
c.dots([at(LINE[0])], 2.2, "hi");

// ── القوالب المتحركة ──
const padSolid = (z0, thick, back = 2) => {
  c.solid(k.slabOf({ ...PAD, r: 3 }, z0, thick, P, 4, 0.5), { tone: "mid", tag: "pad" });           // مادة الاحتكاك
  c.solid(k.slabOf({ x: PAD.x - 2, y: PAD.y - 2, w: PAD.w + 4, d: PAD.d + 4, r: 2 }, z0 + thick, back, P, 3, 0.4), { tone: "hi" });   // الصفيحة
};
const padTop = c.tmpl(() => padSolid(DISC.z1 + 2.5, 4.5));
const padTopWorn = c.tmpl(() => padSolid(DISC.z1 + 2.5 + 3, 1.5));
const padBot = c.tmpl(() => {
  c.solid(k.slabOf({ x: PAD.x - 2, y: PAD.y - 2, w: PAD.w + 4, d: PAD.d + 4, r: 2 }, DISC.z0 - 2.5 - 4.5 - 2, 2, P, 3, 0.4), { tone: "hi" });
  c.solid(k.slabOf({ ...PAD, r: 3 }, DISC.z0 - 2.5 - 4.5, 4.5, P, 4, 0.5), { tone: "mid", tag: "pad" });
});
const piston = c.tmpl(() => {
  c.solid(k.cylinder(PIST.c[0], PIST.c[1], PIST.r, DISC.z1 + 2.5 + 6.5, PIST.z1 - (DISC.z1 + 9), P, 36, 1), { tone: "hi", tag: "piston" });
  c.line(k.ring(PIST.c[0], PIST.c[1], PIST.r - 4, PIST.z1, P, 28), "faint");
});

finish({
  P, c, file: join(HERE, "../assets/brake"), width: WIDTH, height: HEIGHT,
  templates: { padTop, padTopWorn, padBot, piston },
  world: { DISC, HUB, CAL, UP, LOW, PAD, PIST, LINE, PEDAL, MC, MC_Z },
});
