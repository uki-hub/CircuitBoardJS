import { useEffect } from "react";
import { Layer, Rect } from "react-konva";
import useCircuitBoard from "../../../stores/useCircuitBoard";
import { useShallow } from "zustand/react/shallow";
import Cabling from "../Components/Cabling";
import Cables from "../Components/Cables";
import Components from "../Components/Components";

const ComponentLayer = () => {
  const { boardInfo, mouseDownHandler, mouseUpHandler, mouseMoveHandler } = useCircuitBoard(
    useShallow((state) => ({
      boardInfo: state.boardInfo,

      // event
      mouseDownHandler: state.mouseDownHandler,
      mouseUpHandler: state.mouseUpHandler,
      mouseMoveHandler: state.mouseMoveHandler,
    }))
  );

  useEffect(() => {
    console.warn("ComponentLayer rendering...");
  });

  // View order
  // GridLayer -> GridPointLayer -> Cables -> Cabling Cable -> Component -> ConnectorPin -> ComponentFrame

  return (
    <Layer onMouseDown={mouseDownHandler} onMouseUp={mouseUpHandler} onMouseMove={mouseMoveHandler}>
      {/* SizedBox */}
      <Rect width={boardInfo.width} height={boardInfo.height} />

      <Cables />
      <Cabling />

      {/* Collections */}
      <Components />
    </Layer>
  );
};

export default ComponentLayer;
