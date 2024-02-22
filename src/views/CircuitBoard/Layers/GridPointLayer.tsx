import { Circle, Layer, Rect } from "react-konva";
import useCircuitBoard from "../../../stores/useCircuitBoard";
import { useShallow } from "zustand/react/shallow";

const GridPointLayer = () => {
  const { boardInfo, gridPointPos, isFrameVisible } = useCircuitBoard(
    useShallow((state) => ({
      boardInfo: state.boardInfo,
      gridPointPos: state.gridPointPos,
      isFrameVisible: state.isFrameVisible,
    }))
  );

  if (isFrameVisible) return <></>;

  return (
    <Layer>
      <Rect width={boardInfo.width} height={boardInfo.height} />
      <Circle {...gridPointPos} radius={boardInfo.gridSize / 4} fill="#ddd" />
    </Layer>
  );
};

export default GridPointLayer;
