import { Line } from "react-konva";

interface CableProps {
  id: string;
  points: number[];
  cableSize: number;
}

const Cable = (props: CableProps) => {
  return <Line componentType="cable" id={props.id} points={props.points} stroke={"darkorange"} strokeWidth={props.cableSize} />;
};

export default Cable;
