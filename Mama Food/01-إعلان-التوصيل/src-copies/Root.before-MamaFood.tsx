 import React from "react";
import {
  AbsoluteFill,
  Composition,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FPS as IMG_8765_FPS, Main as IMG8765, TOTAL_FRAMES as IMG_8765_FRAMES } from "./videos/IMG_8765/Main";
import { StyleDemo } from "./videos/StyleDemo";
import { BackgroundPreview } from "./videos/BackgroundPreview";
import { FPS as BARCA_FPS, Main as BarcaReport, TOTAL_FRAMES as BARCA_FRAMES } from "./videos/BarcaReport/Main";
import { FPS as TEMPLATE_FPS, Main as Template, TOTAL_FRAMES as TEMPLATE_FRAMES } from "./videos/_template/Main";
import { END_FPS as ANGORA_END_FPS, END_FRAMES as ANGORA_END_FRAMES, EndCard as AngoraEndCard } from "./videos/AngoraAd/EndCard";
import { FPS as ANGORA_NEW_FPS, Main as AngoraNew, TOTAL as ANGORA_NEW_FRAMES } from "./videos/AngoraNew/Main";
import { FPS as UROOJ_FPS, Main as UroojGeneral, TOTAL as UROOJ_FRAMES } from "./videos/UroojGeneral/Main";
import { FPS as VALORY_FPS, Main as ValoryAd, TOTAL as VALORY_FRAMES } from "./videos/ValoryAd/Main";
import { FPS as MANUTD_FPS, Main as ManUtdReport, TOTAL_FRAMES as MANUTD_FRAMES } from "./videos/ManUtdReport/Main";
import { FPS as RAF3_FPS, Main as RafidainV3, TOTAL as RAF3_FRAMES } from "./videos/RafidainV3/Main";
import { FPS as RAFIDAIN_FPS, Main as RafidainVO, TOTAL as RAFIDAIN_FRAMES } from "./videos/RafidainVO/Main";
import { FPS as ABMETA_FPS, Main as AnyMetaTutorial, TOTAL as ABMETA_FRAMES } from "./videos/AnyMetaTutorial/Main";
import { EndV2 as AngoraEndV2, EndV3 as AngoraEndV3, EndV4 as AngoraEndV4 } from "./videos/AngoraAd/EndCardVariants";

const HelloTest: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = spring({ frame, fps, config: { damping: 12 } });
  const opacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#111",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Segoe UI, Tahoma, sans-serif",
      }}
    >
      <div style={{ color: "white", fontSize: 110, fontWeight: 800, transform: `scale(${scale})`, opacity }}>
        Remotion OK
      </div>
      <div dir="rtl" style={{ color: "#ffcc00", fontSize: 80, marginTop: 40, opacity }}>
        محرر الفيديو جاهز
      </div>
    </AbsoluteFill>
  );
};

export const Root: React.FC = () => (
  <>
    <Composition id="HelloTest" component={HelloTest} durationInFrames={60} fps={30} width={1080} height={1920} />
    <Composition
      id="IMG8765"
      component={IMG8765}
      durationInFrames={IMG_8765_FRAMES}
      fps={IMG_8765_FPS}
      width={1080}
      height={1920}
    />
    <Composition id="StyleDemo" component={StyleDemo} durationInFrames={90} fps={30} width={1080} height={1920} />
    <Composition id="BackgroundPreview" component={BackgroundPreview} durationInFrames={90} fps={30} width={1080} height={1920} />
    <Composition id="BarcaReport" component={BarcaReport} durationInFrames={BARCA_FRAMES} fps={BARCA_FPS} width={1080} height={1920} />
    <Composition
      id="Template"
      component={Template}
      durationInFrames={TEMPLATE_FRAMES}
      fps={TEMPLATE_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="AngoraEndCard"
      component={AngoraEndCard}
      durationInFrames={ANGORA_END_FRAMES}
      fps={ANGORA_END_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="AngoraEndCard45"
      component={AngoraEndCard}
      durationInFrames={ANGORA_END_FRAMES}
      fps={ANGORA_END_FPS}
      width={1080}
      height={1350}
    />
    <Composition
      id="AngoraEndCard11"
      component={AngoraEndCard}
      durationInFrames={ANGORA_END_FRAMES}
      fps={ANGORA_END_FPS}
      width={1080}
      height={1080}
    />
    <Composition id="AngoraEndV2" component={AngoraEndV2} durationInFrames={ANGORA_END_FRAMES} fps={ANGORA_END_FPS} width={1080} height={1920} />
    <Composition id="AngoraEndV3" component={AngoraEndV3} durationInFrames={ANGORA_END_FRAMES} fps={ANGORA_END_FPS} width={1080} height={1920} />
    <Composition id="AngoraEndV4" component={AngoraEndV4} durationInFrames={ANGORA_END_FRAMES} fps={ANGORA_END_FPS} width={1080} height={1920} />
    <Composition id="AngoraEndV4Tajawal" component={AngoraEndV4} defaultProps={{ font: "Tajawal" }} durationInFrames={ANGORA_END_FRAMES} fps={ANGORA_END_FPS} width={1080} height={1920} />
    <Composition id="AngoraEndV4Almarai" component={AngoraEndV4} defaultProps={{ font: "Almarai" }} durationInFrames={ANGORA_END_FRAMES} fps={ANGORA_END_FPS} width={1080} height={1920} />
    <Composition id="AngoraEndV4Cairo" component={AngoraEndV4} defaultProps={{ font: "Cairo" }} durationInFrames={ANGORA_END_FRAMES} fps={ANGORA_END_FPS} width={1080} height={1920} />
    <Composition id="AngoraEndV4Baloo" component={AngoraEndV4} defaultProps={{ font: "Baloo Bhaijaan 2" }} durationInFrames={ANGORA_END_FRAMES} fps={ANGORA_END_FPS} width={1080} height={1920} />
    {/* the approved end card (design 4 · Baloo Bhaijaan 2) in the three delivery sizes */}
    <Composition id="AngoraEndFinal" component={AngoraEndV4} defaultProps={{ font: "Baloo Bhaijaan 2" }} durationInFrames={ANGORA_END_FRAMES} fps={ANGORA_END_FPS} width={1080} height={1920} />
    <Composition id="AngoraEndFinal45" component={AngoraEndV4} defaultProps={{ font: "Baloo Bhaijaan 2" }} durationInFrames={ANGORA_END_FRAMES} fps={ANGORA_END_FPS} width={1080} height={1350} />
    <Composition id="AngoraEndFinal11" component={AngoraEndV4} defaultProps={{ font: "Baloo Bhaijaan 2" }} durationInFrames={ANGORA_END_FRAMES} fps={ANGORA_END_FPS} width={1080} height={1080} />
    {/* إعلان أنقوره الجديد (2026-11-11) — render with --public-dir pointing at eidter/أنقوره/02-الإعلان-الجديد/public */}
    <Composition id="AngoraNew" component={AngoraNew} durationInFrames={ANGORA_NEW_FRAMES} fps={ANGORA_NEW_FPS} width={1080} height={1920} />
    {/* كراج العروج — إعلان عام (2026-11-12) — render with --public-dir pointing at eidter/كراج العروج/01-إعلان-عام/public */}
    <Composition id="UroojGeneral" component={UroojGeneral} defaultProps={{ font: "Cairo" }} durationInFrames={UROOJ_FRAMES} fps={UROOJ_FPS} width={1080} height={1920} />
    <Composition id="UroojGeneralTajawal" component={UroojGeneral} defaultProps={{ font: "Tajawal" }} durationInFrames={UROOJ_FRAMES} fps={UROOJ_FPS} width={1080} height={1920} />
    <Composition id="UroojGeneralKufi" component={UroojGeneral} defaultProps={{ font: "Noto Kufi Arabic" }} durationInFrames={UROOJ_FRAMES} fps={UROOJ_FPS} width={1080} height={1920} />
    {/* فالوري للعطور — إعلان المنتجات (2026-11-13) — render with --public-dir pointing at eidter/فلوري للعطور/01-إعلان-العطور/public */}
    <Composition id="ValoryA" component={ValoryAd} defaultProps={{ variant: "A" as const }} durationInFrames={VALORY_FRAMES} fps={VALORY_FPS} width={1080} height={1920} />
    <Composition id="ValoryB" component={ValoryAd} defaultProps={{ variant: "B" as const }} durationInFrames={VALORY_FRAMES} fps={VALORY_FPS} width={1080} height={1920} />
    <Composition id="ValoryC" component={ValoryAd} defaultProps={{ variant: "C" as const }} durationInFrames={VALORY_FRAMES} fps={VALORY_FPS} width={1080} height={1920} />
    {/* تقرير مانشستر يونايتد (2026-11-14) — render with --public-dir pointing at eidter/رياضة/01-مانشستر-يونايتد/public */}
    <Composition id="ManUtdReport" component={ManUtdReport} durationInFrames={MANUTD_FRAMES} fps={MANUTD_FPS} width={1080} height={1920} />
    <Composition id="RafidainV3" component={RafidainV3} durationInFrames={RAF3_FRAMES} fps={RAF3_FPS} width={1080} height={1920} />
    <Composition id="RafidainVO" component={RafidainVO} durationInFrames={RAFIDAIN_FRAMES} fps={RAFIDAIN_FPS} width={1080} height={1920} />
    {/* Any Business — شرح ربط ميتا 16:9 (2026-11-19) — render with --public-dir pointing at eidter/Any Business/03-شرح-ربط-ميتا */}
    <Composition id="AnyMetaTutorial" component={AnyMetaTutorial} durationInFrames={ABMETA_FRAMES} fps={ABMETA_FPS} width={1920} height={1080} />
  </>
);
