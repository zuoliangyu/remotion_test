import { Composition } from "remotion";
import { Can } from "./Can";
import { CAN_GUIDE_TOTAL_FRAMES } from "./can-guide/shared";
import { FPS, HEIGHT, WIDTH } from "./styles";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="can"
      component={Can}
      durationInFrames={CAN_GUIDE_TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
