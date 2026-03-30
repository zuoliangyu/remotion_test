import { Composition } from "remotion";
import { AdcDac } from "./AdcDac";
import { ADC_DAC_TOTAL_FRAMES } from "./adc-dac-guide/shared";
import { FPS, HEIGHT, WIDTH } from "./styles";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="adc-dac"
      component={AdcDac}
      durationInFrames={ADC_DAC_TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
