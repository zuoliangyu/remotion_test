import React from "react";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { useVideoConfig } from "remotion";
import {
  AdcDacLoopScene,
  AdcDacTitleScene,
  AdcOverviewScene,
  AnalogDigitalScene,
  ChecklistScene,
  DacModesScene,
  DacOverviewScene,
  QuantizationScene,
  SamplingScene,
  Stm32AdcConfigScene,
  Stm32AdcPathScene,
  Stm32AdcTipsScene,
  Stm32DacConfigScene,
  SummaryScene,
} from "./adc-dac-guide/scenes";
import { SCENE_DURATIONS_SECONDS, TRANSITION_SECONDS } from "./adc-dac-guide/shared";

export const AdcDac: React.FC = () => {
  const { fps } = useVideoConfig();
  const transitionFrames = Math.round(TRANSITION_SECONDS * fps);

  const scenes = [
    <AdcDacTitleScene key="title" />,
    <AnalogDigitalScene key="analog-digital" />,
    <AdcOverviewScene key="adc-overview" />,
    <SamplingScene key="sampling" />,
    <QuantizationScene key="quantization" />,
    <Stm32AdcPathScene key="adc-path" />,
    <Stm32AdcConfigScene key="adc-config" />,
    <Stm32AdcTipsScene key="adc-tips" />,
    <DacOverviewScene key="dac-overview" />,
    <DacModesScene key="dac-modes" />,
    <Stm32DacConfigScene key="dac-config" />,
    <AdcDacLoopScene key="loop" />,
    <ChecklistScene key="checklist" />,
    <SummaryScene key="summary" />,
  ];

  return (
    <TransitionSeries>
      {scenes.map((scene, index) => (
        <React.Fragment key={index}>
          <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS_SECONDS[index] * fps}>
            {scene}
          </TransitionSeries.Sequence>
          {index < scenes.length - 1 ? (
            <TransitionSeries.Transition
              presentation={
                index % 2 === 0
                  ? fade()
                  : slide({ direction: index % 4 === 1 ? "from-right" : "from-left" })
              }
              timing={linearTiming({ durationInFrames: transitionFrames })}
            />
          ) : null}
        </React.Fragment>
      ))}
    </TransitionSeries>
  );
};
