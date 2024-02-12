import { Stage } from "react-konva";
import GridLayer from "./Layers/GridLayes";
import useCircuitBoard from "../../stores/useCircuitBoard";
import ComponentLayer from "./Layers/ComponentLayer";
import GridPointLayer from "./Layers/GridPointLayer";

const CircuitBoard = () => {
  const { boardInfo } = useCircuitBoard.getState();

  return (
    <Stage width={boardInfo.width} height={boardInfo.height}>
      <GridLayer />
      <GridPointLayer />
      <ComponentLayer />
    </Stage>
  );
};

export default CircuitBoard;
