import { Layer, Rect } from "react-konva";
import useCircuitBoard from "../../../stores/useCircuitBoard";
import { useShallow } from "zustand/react/shallow";

const InfoLayer = () => {
  const { boardInfo } = useCircuitBoard(
    useShallow((state) => ({
      boardInfo: state.boardInfo,
    }))
  );

  return (
    <Layer>
      <Rect width={boardInfo.width} height={boardInfo.height} />
    </Layer>
  );
};

export default InfoLayer;
