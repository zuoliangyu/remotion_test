import { Composition } from "remotion";
import { Uart } from "./Uart";
import { FPS, WIDTH, HEIGHT } from "./styles";

// Total duration calculation:
// Scenes: 5 + 8 + 10 + 10 + 9 + 9 + 8 + 7 = 66 seconds
// Transitions: 7 transitions * 0.8s = 5.6 seconds overlap
// Total: 66 - 5.6 = 60.4 seconds (~1 minute)
const TRANSITION_SECONDS = 0.8;
const SCENE_DURATIONS = [5, 8, 10, 10, 9, 9, 8, 7]; // in seconds
const TOTAL_SCENES_SEC = SCENE_DURATIONS.reduce((a, b) => a + b, 0);
const TOTAL_TRANSITIONS_SEC = (SCENE_DURATIONS.length - 1) * TRANSITION_SECONDS;
const TOTAL_DURATION_SEC = TOTAL_SCENES_SEC - TOTAL_TRANSITIONS_SEC;
const TOTAL_FRAMES = Math.ceil(TOTAL_DURATION_SEC * FPS);

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="uart"
      component={Uart}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
