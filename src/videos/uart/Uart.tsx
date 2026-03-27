import React from "react";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { useVideoConfig } from "remotion";
import { TitleScene } from "./scenes/TitleScene";
import { WhatIsUartScene } from "./scenes/WhatIsUartScene";
import { ComparisonScene } from "./scenes/ComparisonScene";
import { DataFrameScene } from "./scenes/DataFrameScene";
import { TransmissionScene } from "./scenes/TransmissionScene";
import { BaudRateScene } from "./scenes/BaudRateScene";
import { ApplicationScene } from "./scenes/ApplicationScene";
import { SummaryScene } from "./scenes/SummaryScene";

export const Uart: React.FC = () => {
  const { fps } = useVideoConfig();

  const TRANSITION_DURATION = Math.round(0.8 * fps); // 0.8s transitions

  return (
    <TransitionSeries>
      {/* Scene 1: Title - 5s */}
      <TransitionSeries.Sequence durationInFrames={5 * fps}>
        <TitleScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
      />

      {/* Scene 2: What is UART - 8s */}
      <TransitionSeries.Sequence durationInFrames={8 * fps}>
        <WhatIsUartScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-left" })}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
      />

      {/* Scene 3: UART vs SPI vs I2C - 10s (NEW) */}
      <TransitionSeries.Sequence durationInFrames={10 * fps}>
        <ComparisonScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
      />

      {/* Scene 4: Data Frame Structure - 10s */}
      <TransitionSeries.Sequence durationInFrames={10 * fps}>
        <DataFrameScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
      />

      {/* Scene 5: Transmission Flow - 9s (NEW) */}
      <TransitionSeries.Sequence durationInFrames={9 * fps}>
        <TransmissionScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
      />

      {/* Scene 6: Baud Rate - 9s */}
      <TransitionSeries.Sequence durationInFrames={9 * fps}>
        <BaudRateScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-left" })}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
      />

      {/* Scene 7: Applications - 8s */}
      <TransitionSeries.Sequence durationInFrames={8 * fps}>
        <ApplicationScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
      />

      {/* Scene 8: Summary - 7s */}
      <TransitionSeries.Sequence durationInFrames={7 * fps}>
        <SummaryScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
