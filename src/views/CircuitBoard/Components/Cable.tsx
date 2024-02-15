import { Line } from "react-konva";
import useCircuitBoard from "../../../stores/useCircuitBoard";

interface CableProps {
  id: string;
  points: number[];
}

const Cable = (props: CableProps) => {
  const { lineSize } = useCircuitBoard.getState().boardInfo;

  return <Line componentType="cable" id={props.id} points={props.points} stroke={"darkorange"} strokeWidth={lineSize + 1} />;
};

export default Cable;
