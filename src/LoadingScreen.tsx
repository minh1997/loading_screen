import React from "react";
import { AbsoluteFill } from "remotion";
import { Sky } from "./components/Sky";
import { Sleigh } from "./components/Sleigh";
import { FarLandscape, Garland, NearGround } from "./components/Landscape";
import { Snow } from "./components/Snow";
import { LoadingText } from "./components/LoadingText";
import { CharacterLayer } from "./components/Characters";
import type { TargetKind } from "./components/targets/Targets";

export interface LoadingScreenProps extends Record<string, unknown> {
  /** What the girl chases: "star" (default), "gingerbread" or "present" */
  target: TargetKind;
  /** Text shown in the middle of the screen */
  text: string;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ target = "star", text = "Now Loading" }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#2b2f6f", overflow: "hidden" }}>
      <Sky />
      <Sleigh />
      <Snow layer="back" />
      <FarLandscape />
      <CharacterLayer layer="far" target={target} />
      <NearGround />
      <LoadingText text={text} />
      <CharacterLayer layer="front" target={target} />
      <Garland />
      <Snow layer="front" />
    </AbsoluteFill>
  );
};
