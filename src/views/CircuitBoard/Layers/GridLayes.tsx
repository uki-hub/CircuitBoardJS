import { Layer, Line } from "react-konva";
import useCircuitBoard from "../../../stores/useCircuitBoard";
import { useShallow } from "zustand/react/shallow";

const GridLayer = () => {
  const { info } = useCircuitBoard(
    useShallow((state) => ({
      info: state.boardInfo,
    }))
  );

  const lines: JSX.Element[] = [];

  // Create vertical lines
  for (let i = 0; i < info.width; i += info.gridSize) {
    lines.push(<Line key={`v${i}`} points={[i, 0, i, info.height]} stroke="#ddd" strokeWidth={1} />);
  }

  // Create horizontal lines
  for (let j = 0; j < info.height; j += info.gridSize) {
    lines.push(<Line key={`h${j}`} points={[0, j, info.width, j]} stroke="#ddd" strokeWidth={1} />);
  }

  return <Layer>{lines}</Layer>;
};

export default GridLayer;
