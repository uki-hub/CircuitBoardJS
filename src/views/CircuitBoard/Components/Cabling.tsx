import { useShallow } from "zustand/react/shallow";
import useCircuitBoard from "../../../stores/useCircuitBoard";
import { Line } from "react-konva";

const Cabling = () => {
  const { boardInfo, getCablingPos, isCabling } = useCircuitBoard(
    useShallow((state) => ({
      boardInfo: state.boardInfo,

      // cabling
      isCabling: state.isCabling,
      cablingFrom: state.cablingFrom,
      cablingTo: state.cablingTo,
      cablingSource: state.cablingSource,

      getCablingPos: state.getCablingPos,
    }))
  );

  if (!isCabling) return <></>;

  return <Line points={getCablingPos()} stroke={"darkorange"} strokeWidth={boardInfo.lineSize + 1} />;
};

export default Cabling;
