import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  OffthreadVideo,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// كراج العروج — إعلان عام (2026-11-12) — 9:16 · 1080×1920 · 24 fps · 25 s.
// Assets come from the project's own public dir (eidter\كراج العروج\01-إعلان-عام\public), rendered with --public-dir.
// Story (cut on the spoken words, the voices come from the client's own clips — see tools/audio.py):
//   customer in his car «المكيف ما يبرد… ولمبة المكينة ولعت… أبي كراج أثق فيه» (check-engine insert hides the jump)
//   → storefront + logo stamp «كراج العروج… وين ما كان عطل سيارتك؟» → scanner «عندنا حلّه»
//   → one shot per spoken service «مكينة، قير، تكييف، فرامل، سمكرة وصبغ، صيانة كاملة»
//   → mechanic with the customer «سيارتك جاهزة وشغلنا مضمون» (the insurance/instalments half is NOT used)
//   → end card: logo, «سيارتك بأيدي خبراء», call/WhatsApp +974 7083 8010, address.
// No prices or offers (none confirmed). Safe zone for every word: y 270..1248, x 90..990. Nothing over faces. No shake.

export const FPS = 24;
export const TOTAL = 600;

const RED = "#EF3B3A"; // sampled from the logo
const RED_D = "#B0141B";
const INK = "#0B0B0D";
const AMBER = "#FFB21E";
const PHONE = "7083 8010";

export type UroojProps = { font?: string };
const FontCtx = React.createContext("Cairo");
const useFam = () => `'${React.useContext(FontCtx)}', sans-serif`;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.33, 0, 0.2, 1);
const out3 = Easing.out(Easing.cubic);

let fontsStarted = false;
const ensureFonts = () => {
  if (fontsStarted || typeof document === "undefined") return;
  fontsStarted = true;
  const list: [string, string, string][] = [
    ["Cairo", "fonts/Cairo-Variable.ttf", "200 1000"],
    ["Tajawal", "fonts/Tajawal-Black.ttf", "900"],
    ["Tajawal", "fonts/Tajawal-ExtraBold.ttf", "800"],
    ["Noto Kufi Arabic", "fonts/NotoKufiArabic.ttf", "100 900"],
  ];
  const h = delayRender("Loading fonts");
  Promise.all(
    list.map(([fam, file, weight]) =>
      new FontFace(fam, `url('${staticFile(file)}') format('truetype')`, { weight })
        .load()
        .then((f) => document.fonts.add(f))
        .catch((e) => console.error(fam, e)),
    ),
  ).then(() => continueRender(h));
};
ensureFonts();

/* ─────────────── timeline (frames @ 24 fps) — cuts sit on the spoken words ─────────────── */
export const T = {
  hook: 0, // c49 «المكيف ما يبرد»
  light: 36, // c40 «ولمبة المكينة ولعت»
  want: 77, // c49 «أبي كراج… أبي كراج أثق فيه»
  shop: 132, // c48 «كراج العروج… وين ما كان عطل سيارتك؟»
  fix: 212, // c54 «عندنا حلّه»
  engine: 237, // c62 «مكينة»   (the service list voice starts here)
  gear: 259, // c35 «قير»
  ac: 277, // c34 «تكييف»
  brakes: 299, // c60 «فرامل»
  paint: 320, // c36 «سمكرة وصبغ»
  full: 365, // c67 → c66 → c55 «صيانة كاملة»
  ready: 393, // c70 «سيارتك جاهزة وشغلنا مضمون»
  end: 456, // end card «كراج العروج… سيارتك بأيدي خبراء»
};

/* ─────────────── building blocks ─────────────── */

// A shot: optional snap-in (scale 1.07 → 1 over 5 frames, no shake), then a slow push-in.
const Clip: React.FC<{ src: string; from?: number; len: number; z0?: number; z1?: number; origin?: string; snap?: boolean; dim?: number }> = ({
  src,
  from = 0,
  len,
  z0 = 1.0,
  z1 = 1.05,
  origin = "50% 50%",
  snap = true,
  dim = 0,
}) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, len], [z0, z1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const s = snap ? interpolate(f, [0, 5], [1.07, 1], { ...clamp, easing: out3 }) : 1;
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#000" }}>
      <AbsoluteFill style={{ transform: `scale(${z * s})`, transformOrigin: origin }}>
        <OffthreadVideo
          src={staticFile(`clips/${src}.mp4`)}
          startFrom={from}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "saturate(1.06) contrast(1.07) brightness(1.01)" }}
        />
      </AbsoluteFill>
      {dim > 0 && <AbsoluteFill style={{ background: `rgba(0,0,0,${dim})` }} />}
      <AbsoluteFill style={{ background: "radial-gradient(120% 85% at 50% 45%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.32) 100%)" }} />
    </AbsoluteFill>
  );
};

// One diagonal pass of light (inside an overflow:hidden or masked parent).
const Shine: React.FC<{ at: number; dur?: number; width?: number; strength?: number }> = ({ at, dur = 14, width = 30, strength = 0.7 }) => {
  const f = useCurrentFrame();
  if (f < at || f > at + dur) return null;
  const p = interpolate(f, [at, at + dur], [-0.5, 1.5], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <div
      style={{
        position: "absolute",
        top: "-60%",
        bottom: "-60%",
        left: `${p * 100 - width / 2}%`,
        width: `${width}%`,
        transform: "rotate(18deg)",
        background: `linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,${strength}) 50%, rgba(255,255,255,0) 100%)`,
        mixBlendMode: "screen",
        pointerEvents: "none",
      }}
    />
  );
};

const Flash: React.FC<{ at: number; peak?: number; len?: number }> = ({ at, peak = 0.8, len = 6 }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at, at + 1, at + len], [0, peak, 0], clamp);
  return o > 0 ? <AbsoluteFill style={{ background: "#FFFFFF", opacity: o, pointerEvents: "none" }} /> : null;
};

// Spoken line: dark glass bar, red accent on the reading side (right), wiped in from the right.
const Line: React.FC<{ top: number; at: number; out?: number; size?: number; children: React.ReactNode }> = ({ top, at, out, size = 96, children }) => {
  const f = useCurrentFrame();
  const fam = useFam();
  const k = interpolate(f, [at, at + 6], [0, 1], { ...clamp, easing: out3 });
  const o = out === undefined ? 1 : interpolate(f, [out, out + 3], [1, 0], clamp);
  if (k <= 0 || o <= 0) return null;
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: o }}>
      <div
        dir="rtl"
        style={{
          position: "relative",
          maxWidth: 920,
          padding: `${size * 0.04}px ${size * 0.42}px ${size * 0.14}px`,
          background: "linear-gradient(180deg, rgba(18,18,22,0.84) 0%, rgba(6,6,8,0.84) 100%)",
          borderRight: `${Math.round(size * 0.12)}px solid ${RED}`,
          borderRadius: 10,
          boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
          color: "#FFFFFF",
          fontFamily: fam,
          fontWeight: 900,
          fontSize: size,
          lineHeight: 1.35,
          whiteSpace: "nowrap",
          clipPath: `inset(0 0 0 ${(1 - k) * 100}%)`,
          transform: `translateX(${(1 - k) * -30}px)`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

const Red: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: RED }}>{children}</span>;
// words that join a line later (space is kept so the bar does not jump; they fade + rise in)
const Late: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 5], [0, 1], { ...clamp, easing: out3 });
  return <span style={{ display: "inline-block", opacity: k, transform: `translateY(${(1 - k) * 18}px)` }}>{children}</span>;
};
const Warn: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: AMBER }}>{children}</span>;

// Montage label: slanted red tag, white ink, slides in from the right with a white streak.
const Tag: React.FC<{ at?: number; top?: number; size?: number; children: React.ReactNode }> = ({ at = 0, top = 1060, size = 120, children }) => {
  const f = useCurrentFrame();
  const fam = useFam();
  const k = interpolate(f, [at, at + 5], [0, 1], { ...clamp, easing: out3 });
  if (k <= 0) return null;
  const streak = interpolate(f, [at, at + 7], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: k }}>
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          transform: `translateX(${(1 - k) * -70}px) skewX(-12deg)`,
          background: `linear-gradient(180deg, ${RED} 0%, ${RED_D} 100%)`,
          padding: `0 ${size * 0.45}px`,
          boxShadow: "0 18px 40px rgba(0,0,0,0.5), inset 0 3px 0 rgba(255,255,255,0.25)",
          borderLeft: "10px solid #FFFFFF",
        }}
      >
        <div dir="rtl" style={{ transform: "skewX(12deg)", color: "#FFFFFF", fontFamily: fam, fontWeight: 900, fontSize: size, lineHeight: 1.4, whiteSpace: "nowrap", textShadow: "0 4px 12px rgba(0,0,0,0.35)" }}>
          {children}
        </div>
        {streak < 1 && (
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              width: "35%",
              left: `${130 - streak * 170}%`,
              background: "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,0) 100%)",
            }}
          />
        )}
      </div>
    </div>
  );
};

// The logo stamped in (scale 1.5 → 1, blur → sharp) with one shine pass masked to the logo pixels.
const LOGO_AR = 817 / 772; // h / w of public/logo.png
const Stamp: React.FC<{ at: number; width: number; top: number; left?: number; out?: number }> = ({ at, width, top, left, out }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 6], [0, 1], { ...clamp, easing: out3 });
  const o = out === undefined ? 1 : interpolate(f, [out, out + 4], [1, 0], clamp);
  if (k <= 0 || o <= 0) return null;
  const h = width * LOGO_AR;
  const mask = `url('${staticFile("logo.png")}')`;
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: left ?? (1080 - width) / 2,
        width,
        height: h,
        opacity: k * o,
        transform: `scale(${1.5 - 0.5 * k})`,
        filter: `blur(${(1 - k) * 10}px) drop-shadow(0 18px 30px rgba(0,0,0,0.6))`,
      }}
    >
      <Img src={staticFile("logo.png")} style={{ width: "100%", height: "100%", display: "block" }} />
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", WebkitMaskImage: mask, maskImage: mask, WebkitMaskSize: "100% 100%", maskSize: "100% 100%" }}>
        <Shine at={at + 7} dur={14} width={26} strength={0.75} />
      </div>
    </div>
  );
};

const CheckBadge: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ flex: "none" }}>
    <circle cx="50" cy="50" r="46" fill={RED} />
    <path d="M28 52 L44 67 L73 35" stroke="#FFFFFF" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

const CALL =
  "M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z";
const ChatIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "relative", flex: "none" }}>
    <path d="M50 6 A44 44 0 1 1 27 87 L8 94 L14 74 A44 44 0 0 1 50 6 Z" fill="#FFFFFF" />
    <g transform="translate(25 24) scale(2.1)">
      <path d={CALL} fill={RED_D} />
    </g>
  </svg>
);
const PinIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ flex: "none" }}>
    <path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" fill={RED} />
  </svg>
);

// small logo bug in the top-right corner while the services run
const Bug: React.FC<{ len: number }> = ({ len }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 6, len - 4, len], [0, 0.95, 0.95, 0], clamp);
  return <Img src={staticFile("logo.png")} style={{ position: "absolute", top: 280, right: 92, width: 132, opacity: o, filter: "drop-shadow(0 6px 14px rgba(0,0,0,0.65))" }} />;
};

/* ─────────────── scenes with their own layout ─────────────── */

// 2 · the check-engine light: amber glow breathing behind the icon
const LightGlow: React.FC = () => {
  const f = useCurrentFrame();
  const g = 0.35 + 0.25 * Math.sin(f / 3);
  return <AbsoluteFill style={{ background: `radial-gradient(28% 16% at 50% 53%, rgba(255,160,20,${g}) 0%, rgba(255,160,20,0) 100%)`, mixBlendMode: "screen" }} />;
};

// 9 · end card
const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fam = useFam();
  const slogan = interpolate(f, [34, 42], [0, 1], { ...clamp, easing: out3 });
  const cta = spring({ frame: f - 56, fps, config: { damping: 200, mass: 0.7 } });
  const addr = interpolate(f, [70, 80], [0, 1], { ...clamp, easing: ease });
  const pulse = f >= 92 ? 0.025 * Math.exp(-((f - 92) % 20) / 4) : 0;
  const drift = interpolate(f, [0, 144], [1.08, 1.0], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: INK, fontFamily: fam }}>
      {/* the workshop, dark and soft behind */}
      <AbsoluteFill style={{ opacity: 0.3, transform: `scale(${drift})` }}>
        <Img src={staticFile("workshop.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(7px) saturate(0.5) brightness(0.7)" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: `radial-gradient(70% 40% at 50% 30%, rgba(239,59,58,0.28) 0%, rgba(239,59,58,0) 70%), linear-gradient(180deg, rgba(11,11,13,0.2) 0%, rgba(11,11,13,0.75) 70%, rgba(11,11,13,0.95) 100%)` }} />
      {/* two thin red speed lines */}
      {[0, 1].map((i) => {
        const x = interpolate(f, [i * 6, 30 + i * 6], [-1200, 1400], { ...clamp, easing: Easing.inOut(Easing.cubic) });
        return <div key={i} style={{ position: "absolute", top: 884 + i * 14, left: x, width: 900, height: 6 - i * 2, background: `linear-gradient(90deg, rgba(239,59,58,0), ${RED}, rgba(239,59,58,0))`, opacity: 0.9 }} />;
      })}
      <Stamp at={1} width={450} top={274} />
      <div dir="rtl" style={{ position: "absolute", top: 762, left: 0, right: 0, textAlign: "center", color: "#FFFFFF", fontSize: 82, fontWeight: 900, lineHeight: 1.3, opacity: slogan, transform: `translateY(${(1 - slogan) * 20}px)`, textShadow: "0 6px 20px rgba(0,0,0,0.6)" }}>
        سيارتك بأيدي <Red>خبراء</Red>
      </div>
      <div style={{ position: "absolute", top: 918, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: cta, transform: `translateY(${(1 - cta) * 30}px) scale(${1 + pulse})` }}>
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            width: 900,
            height: 196,
            borderRadius: 26,
            background: `linear-gradient(180deg, ${RED} 0%, ${RED_D} 100%)`,
            border: "4px solid rgba(255,255,255,0.92)",
            boxShadow: "0 22px 50px rgba(239,59,58,0.35), inset 0 3px 0 rgba(255,255,255,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 30,
            direction: "rtl",
          }}
        >
          <ChatIcon size={124} />
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", color: "#FFFFFF", position: "relative" }}>
            <div style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.3 }}>للحجز والاستفسار: اتصال أو واتساب</div>
            <div style={{ fontSize: 96, fontWeight: 900, lineHeight: 1.0, direction: "ltr", letterSpacing: 2 }}>
              <span style={{ fontSize: 58, fontWeight: 800, opacity: 0.9 }}>+974 </span>
              {PHONE}
            </div>
          </div>
          <Shine at={66} dur={16} width={24} strength={0.5} />
        </div>
      </div>
      <div dir="rtl" style={{ position: "absolute", top: 1136, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 14, opacity: addr, color: "rgba(255,255,255,0.92)", fontWeight: 700, lineHeight: 1.3 }}>
        <PinIcon size={64} />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          <div style={{ fontSize: 40 }}>المنطقة الصناعية – شارع 16</div>
          <div style={{ fontSize: 34, color: "rgba(255,255,255,0.72)" }}>مقابل سفاري هايبرماركت</div>
        </div>
      </div>
      <Flash at={0} peak={0.75} len={6} />
    </AbsoluteFill>
  );
};

/* ─────────────── the film ─────────────── */

export const Main: React.FC<UroojProps> = ({ font = "Cairo" }) => {
  const seq = (start: number, end: number, node: React.ReactNode) => (
    <Sequence from={start} durationInFrames={end - start}>
      {node}
    </Sequence>
  );
  const over = (start: number, end: number, node: React.ReactNode) => (
    <Sequence from={start} durationInFrames={end - start}>
      {node}
    </Sequence>
  );
  return (
    <FontCtx.Provider value={font}>
      <AbsoluteFill style={{ backgroundColor: "#000", fontFamily: `'${font}', sans-serif` }}>
        {/* 1 · hook — the customer (his own voice). Text is fully on at frame 0: it is also the cover. */}
        {seq(T.hook, T.light, <Clip src="c49" from={20} len={36} z0={1.04} z1={1.08} origin="60% 35%" snap={false} />)}
        {over(T.hook, T.light, <Line top={300} at={-6} size={104}>المكيف ما يبرد؟</Line>)}

        {/* 2 · check-engine light */}
        {seq(T.light, T.want, <Clip src="c40" from={12} len={41} z0={1.0} z1={1.12} origin="50% 53%" />)}
        {over(T.light, T.want, <LightGlow />)}
        {over(
          T.light,
          T.want,
          <>
            <Line top={320} at={1} size={100}>ولمبة المكينة</Line>
            <Line top={500} at={12} size={120}>
              <Warn>ولعت!</Warn>
            </Line>
          </>,
        )}

        {/* 3 · «أبي كراج… أبي كراج أثق فيه» */}
        {/* one bar above his head (zoom anchored at the head so it never grows into the text); «أثق فيه» lands on his second phrase */}
        {seq(T.want, T.shop, <Clip src="c49" from={116} len={55} z0={1.02} z1={1.07} origin="62% 23%" />)}
        {over(
          T.want,
          T.shop,
          <Line top={282} at={3} size={98}>
            أبي كراج <Late at={33}><Red>أثق فيه</Red></Late>
          </Line>,
        )}

        {/* 4 · the answer: storefront + logo stamp */}
        {seq(T.shop, T.fix, <Clip src="c48" from={10} len={80} z0={1.0} z1={1.06} origin="50% 60%" snap={false} />)}
        {over(
          T.shop,
          T.fix,
          <>
            <Flash at={0} peak={0.85} len={7} />
            <Stamp at={1} width={330} top={760} out={32} />
            <Line top={1120} at={3} out={32} size={96}>
              كراج <Red>العروج</Red>
            </Line>
            <Line top={1060} at={35} size={74}>
              وين ما كان عطل سيارتك؟
            </Line>
          </>,
        )}

        {/* 5 · «عندنا حلّه» on the scanner */}
        {seq(T.fix, T.engine, <Clip src="c54" from={24} len={25} z0={1.02} z1={1.07} origin="40% 60%" />)}
        {over(
          T.fix,
          T.engine,
          <Line top={1060} at={2} size={104}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 22 }}>
              <CheckBadge size={96} />
              عندنا حلّه
            </span>
          </Line>,
        )}

        {/* 6 · one shot per spoken service */}
        {seq(T.engine, T.gear, <Clip src="c62" from={8} len={22} z0={1.02} z1={1.06} origin="40% 50%" />)}
        {over(T.engine, T.gear, <Tag at={1}>مكينة</Tag>)}
        {seq(T.gear, T.ac, <Clip src="c35" from={12} len={18} z0={1.02} z1={1.06} origin="45% 55%" />)}
        {over(T.gear, T.ac, <Tag at={1}>قير</Tag>)}
        {seq(T.ac, T.brakes, <Clip src="c34" from={6} len={22} z0={1.02} z1={1.06} origin="40% 65%" />)}
        {over(T.ac, T.brakes, <Tag at={1}>تكييف</Tag>)}
        {seq(T.brakes, T.paint, <Clip src="c60" from={18} len={21} z0={1.02} z1={1.06} origin="50% 45%" />)}
        {over(T.brakes, T.paint, <Tag at={2}>فرامل</Tag>)}
        {seq(T.paint, T.full, <Clip src="c36" from={10} len={45} z0={1.0} z1={1.06} origin="50% 50%" />)}
        {over(T.paint, T.full, <Tag at={2}>سمكرة وصبغ</Tag>)}
        {seq(T.full, 374, <Clip src="c67" from={6} len={9} z0={1.04} z1={1.06} origin="50% 40%" />)}
        {seq(374, 383, <Clip src="c66" from={8} len={9} z0={1.04} z1={1.06} origin="55% 55%" />)}
        {seq(383, T.ready, <Clip src="c55" from={6} len={10} z0={1.04} z1={1.06} origin="50% 55%" />)}
        {over(T.full, T.ready, <Tag at={1}>صيانة كاملة</Tag>)}
        {over(T.fix, T.ready, <Bug len={T.ready - T.fix} />)}

        {/* 7 · ready + guaranteed (the mechanic's own voice) */}
        {seq(T.ready, T.end, <Clip src="c70" from={10} len={63} z0={1.0} z1={1.05} origin="50% 30%" />)}
        {over(
          T.ready,
          T.end,
          <>
            <Line top={950} at={2} size={96}>
              سيارتك <Red>جاهزة</Red>
            </Line>
            <Line top={1112} at={34} size={84}>
              وشغلنا مضمون
            </Line>
          </>,
        )}

        {/* 8 · end card */}
        <Sequence from={T.end} durationInFrames={TOTAL - T.end}>
          <EndCard />
        </Sequence>
      </AbsoluteFill>
    </FontCtx.Provider>
  );
};
