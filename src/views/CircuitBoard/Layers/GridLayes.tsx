import { Layer, Line } from "react-konva";
import useCircuitBoard from "../../../stores/useCircuitBoard";

const GridLayer = () => {
  const { width, height, gridSize, lineSize } = useCircuitBoard.getState().boardInfo;

  const lines: JSX.Element[] = [];

  // Create vertical lines
  for (let i = 0; i < width; i += gridSize) {
    lines.push(<Line key={`v${i}`} points={[i, 0, i, height]} stroke="#ddd" strokeWidth={lineSize} />);
  }

  // Create horizontal lines
  for (let j = 0; j < height; j += gridSize) {
    lines.push(<Line key={`h${j}`} points={[0, j, width, j]} stroke="#ddd" strokeWidth={lineSize} />);
  }

  return <Layer>{lines}</Layer>;
};

export default GridLayer;
