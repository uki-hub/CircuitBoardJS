import { Circle, Layer, Rect } from "react-konva";
import useCircuitBoard from "../../../stores/useCircuitBoard";
import { useShallow } from "zustand/react/shallow";

const GridPointLayer = () => {
  const { boardInfo, gridPointPos, showGridPoint, isRunning } = useCircuitBoard(
    useShallow((state) => ({
      boardInfo: state.boardInfo,
      gridPointPos: state.gridPointPos,
      showGridPoint: state.showGridPoint,
      isRunning: state.isRunning,
    }))
  );

  if (!showGridPoint || isRunning) return <></>;

  return (
    <Layer>
      <Rect width={boardInfo.width} height={boardInfo.height} />
      <Circle {...gridPointPos} radius={boardInfo.gridSize / 4} fill="#ddd" />
    </Layer>
  );
};

export default GridPointLayer;
