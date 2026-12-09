import React from "react";
import { Composition } from "remotion";
import { LoadingScreen, LoadingScreenProps } from "./LoadingScreen";
import { DURATION, FPS, HEIGHT, WIDTH } from "./constants";

const defaultProps: LoadingScreenProps = {
  target: "star",
  text: "Now Loading",
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="LoadingScreen"
      component={LoadingScreen}
      durationInFrames={DURATION}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={defaultProps}
    />
  );
};
