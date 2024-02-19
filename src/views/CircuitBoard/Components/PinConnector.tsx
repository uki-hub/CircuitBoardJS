import { useState } from "react";
import { Circle } from "react-konva";
import PinConnectorModel from "../../../models/PinConnectorModel";

interface PinConnectorProps {
  pin: PinConnectorModel;
}

const PinConnector = ({ pin }: PinConnectorProps) => {
  const [hovering, setHovering] = useState(false);

  return (
    <Circle
      componentType="pin"
      id={pin.id}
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
    />
  );
};

PinConnector.fromArray = (props: { pins: PinConnectorModel[] }) => (
  <>
    {props.pins.map((pin, i) => (
      <PinConnector key={i} pin={pin} />
    ))}
  </>
);

export default PinConnector;
