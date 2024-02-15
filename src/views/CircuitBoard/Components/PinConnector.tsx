import { useRef, useState } from "react";
import { Circle } from "react-konva";
import Konva from "konva";
import PinConnectorModel from "../../../models/PinConnectorModel";

interface PinConnectorProps {
  pin: PinConnectorModel;
}

const PinConnector = ({ pin }: PinConnectorProps) => {
  const [hovering, setHovering] = useState(false);

  const ref = useRef<Konva.Circle>(null);

  return (
    <Circle
      ref={ref}
      {...pin.pos}
      width={10}
      height={10}
      fill={hovering ? "pink" : "red"}
      stroke="black"
      strokeWidth={0.5}
      onMouseMove={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      // onMouseDown={console.log}
      // onMouseUp={console.log}
      onClick={() => console.log(ref.current?.position())}
    />
  );
};

export default PinConnector;
