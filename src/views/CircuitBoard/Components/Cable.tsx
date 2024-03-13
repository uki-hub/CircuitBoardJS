import { Line } from "react-konva";
import useCircuitBoard from "../../../stores/useCircuitBoard";
import CableModel from "../../../models/CableModel";

interface CableProps {
  data: CableModel;
  points: number[];
}

const Cable = (props: CableProps) => {
  const { lineSize } = useCircuitBoard.getState().boardInfo;

  // const text = props.data.running?.status?.voltage?.toString() ?? "";

  return <Line componentType="cable" id={props.data.id} points={props.points} stroke={"darkorange"} strokeWidth={lineSize + 1} />;
};

export default Cable;
