import { Circle, Layer, Rect } from "react-konva";
import useCircuitBoard from "../../../stores/useCircuitBoard";
import { useShallow } from "zustand/react/shallow";

const GridPointLayer = () => {
  const { boardInfo, gridPointPos, showGridPoint, mode } = useCircuitBoard(
    useShallow((state) => ({
      boardInfo: state.boardInfo,
      gridPointPos: state.gridPointPos,
      showGridPoint: state.showGridPoint,
      mode: state.mode,
    }))
  );

  if (!showGridPoint || mode == "running" || mode == "removing") return <></>;

  return (
    <Layer>
      <Rect width={boardInfo.width} height={boardInfo.height} />
      <Circle {...gridPointPos} radius={boardInfo.gridSize / 4} fill="#ddd" />
    </Layer>
  );
};

export default GridPointLayer;
