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
  </>
);
