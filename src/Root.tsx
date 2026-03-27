import { Composition, Folder } from "remotion";
import { Can } from "./videos/can/Can";
import { CAN_GUIDE_TOTAL_FRAMES } from "./videos/can/can-guide/shared";
import { HEIGHT as CAN_HEIGHT, FPS as CAN_FPS, WIDTH as CAN_WIDTH } from "./videos/can/styles";
import { Uart } from "./videos/uart/Uart";
import { UART_TOTAL_FRAMES } from "./videos/uart/metadata";
import {
  HEIGHT as UART_HEIGHT,
  FPS as UART_FPS,
  WIDTH as UART_WIDTH,
} from "./videos/uart/styles";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Protocols">
        <Composition
          id="uart"
          component={Uart}
          durationInFrames={UART_TOTAL_FRAMES}
          fps={UART_FPS}
          width={UART_WIDTH}
          height={UART_HEIGHT}
        />
        <Composition
          id="can"
          component={Can}
          durationInFrames={CAN_GUIDE_TOTAL_FRAMES}
          fps={CAN_FPS}
          width={CAN_WIDTH}
          height={CAN_HEIGHT}
        />
      </Folder>
    </>
  );
};
