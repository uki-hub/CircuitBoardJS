import { useEffect, useRef, useState } from "react";
import { Circle } from "react-konva";
import PinConnectorModel from "../../../models/PinConnectorModel";
import useCircuitBoard from "../../../stores/useCircuitBoard";
import Konva from "konva";
import { useShallow } from "zustand/react/shallow";

interface PinConnectorProps {
  componentId: string;
  pin: PinConnectorModel;
}

const PinConnector = ({ componentId, pin }: PinConnectorProps) => {
  const { boardInfo, pinMouseUpHandler, mode } = useCircuitBoard(
    useShallow((state) => ({
      boardInfo: state.boardInfo,
      pinMouseUpHandler: state.pinMouseUpHandler,
      mode: state.mode,
    }))
  );

  const [hovering, setHovering] = useState(false);

  const ref = useRef<Konva.Circle>(null);

  useEffect(() => {
    console.log(`${pin.id} rendering...`);
  }, []);

  return (
    <Circle
      ref={ref}
      componentType="pin"
      id={pin.id}
      {...pin.pos}
      width={boardInfo.gridSize / 2}
      height={boardInfo.gridSize / 2}
      fill={hovering && mode == "editing" ? "pink" : "red"}
      stroke="black"
      strokeWidth={0.5}
      onMouseMove={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onMouseUp={() =>
        pinMouseUpHandler({
          pinId: pin.id,
          componentId: componentId,
        })
      }
    />
  );
};

PinConnector.fromArray = ({ componentId, pins }: { componentId: string; pins: PinConnectorModel[] }) => (
  <>
    {pins.map((pin, i) => (
      <PinConnector key={i} componentId={componentId} pin={pin} />
    ))}
  </>
);

export default PinConnector;
