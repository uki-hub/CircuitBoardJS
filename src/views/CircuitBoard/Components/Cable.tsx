import { Group, Line } from "react-konva";
import useCircuitBoard from "../../../stores/useCircuitBoard";
import CableModel from "../../../models/CableModel";
import { useShallow } from "zustand/react/shallow";
import { useEffect, useState } from "react";

interface CableProps {
  data: CableModel;
  points: number[];
}

const Cable = ({ data, points }: CableProps) => {
  const { mode, boardInfo, removeCable } = useCircuitBoard(
    useShallow((state) => ({
      mode: state.mode,
      boardInfo: state.boardInfo,
      removeCable: state.removeCable,
    }))
  );

  const [hovering, setHovering] = useState(false);

  const isRemoving = mode == "removing";

  const clickHandler = () => {
    if (!isRemoving) return;

    removeCable(data.id);
  };

  useEffect(() => console.log(`${data.id} rendering...`));

  // const text = props.data.running?.status?.voltage?.toString() ?? "";

  // return <Line componentType="cable" id={props.data.id} points={props.points} stroke={"darkorange"} strokeWidth={lineSize + 1} />;

  return (
    <Group onClick={clickHandler}>
      {isRemoving && hovering && <Line points={points} stroke={"grey"} strokeWidth={boardInfo.lineSize + 10} opacity={0.25} lineCap={"round"} />}
      <Line
        componentType="cable"
        id={data.id}
        points={points}
        stroke={"darkorange"}
        strokeWidth={boardInfo.lineSize + 1}
        lineCap={"round"}
        onMouseMove={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      />
    </Group>
  );
};

export default Cable;
