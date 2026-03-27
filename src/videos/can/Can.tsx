import React from "react";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { useVideoConfig } from "remotion";
import {
  ArbitrationScene,
  CanGuideTitleScene,
  FrameScene,
  WhatIsCanScene,
  WhyCanScene,
} from "./can-guide/basics";
import {
  ApplicationsScene,
  CancatScene,
  OutroScene,
  RelationshipScene,
  SummaryScene,
} from "./can-guide/advanced";
import {
  CanfdScene,
  CanopenIntroScene,
  CanopenWorkflowScene,
} from "./can-guide/protocols";
import { SCENE_DURATIONS_SECONDS, TRANSITION_SECONDS } from "./can-guide/shared";

export const Can: React.FC = () => {
  const { fps } = useVideoConfig();
  const transitionFrames = Math.round(TRANSITION_SECONDS * fps);

  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS_SECONDS[0] * fps}>
        <CanGuideTitleScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: transitionFrames })} />

      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS_SECONDS[1] * fps}>
        <WhatIsCanScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: transitionFrames })} />

      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS_SECONDS[2] * fps}>
        <WhyCanScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: transitionFrames })} />

      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS_SECONDS[3] * fps}>
        <ArbitrationScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-left" })} timing={linearTiming({ durationInFrames: transitionFrames })} />

      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS_SECONDS[4] * fps}>
        <FrameScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: transitionFrames })} />

      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS_SECONDS[5] * fps}>
        <CanopenIntroScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: transitionFrames })} />

      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS_SECONDS[6] * fps}>
        <CanopenWorkflowScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: transitionFrames })} />

      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS_SECONDS[7] * fps}>
        <CanfdScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-left" })} timing={linearTiming({ durationInFrames: transitionFrames })} />

      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS_SECONDS[8] * fps}>
        <RelationshipScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: transitionFrames })} />

      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS_SECONDS[9] * fps}>
        <CancatScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: transitionFrames })} />

      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS_SECONDS[10] * fps}>
        <ApplicationsScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: transitionFrames })} />

      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS_SECONDS[11] * fps}>
        <SummaryScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: transitionFrames })} />

      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS_SECONDS[12] * fps}>
        <OutroScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
