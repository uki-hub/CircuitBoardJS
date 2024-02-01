import { Layer, Line } from "react-konva";

const GridLayer = ({ width, height, gridSize }: { width: number; height: number; gridSize: number }) => {
  const lines: JSX.Element[] = [];

  // Create vertical lines
  for (let i = 0; i < width; i += gridSize) {
    lines.push(<Line key={`v${i}`} points={[i, 0, i, height]} stroke="#ddd" strokeWidth={1} />);
  }

  // Create horizontal lines
  for (let j = 0; j < height; j += gridSize) {
    lines.push(<Line key={`h${j}`} points={[0, j, width, j]} stroke="#ddd" strokeWidth={1} />);
  }

  return <Layer>{lines}</Layer>;
};

export default GridLayer;
