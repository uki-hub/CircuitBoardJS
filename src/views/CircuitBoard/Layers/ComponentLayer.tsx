import { useEffect } from "react";
import { Layer, Rect } from "react-konva";
import useCircuitBoard from "../../../stores/useCircuitBoard";
import { useShallow } from "zustand/react/shallow";
import Cabling from "../Components/Cabling";
import Cables from "../Components/Cables";
import Components from "../Components/Components";

const ComponentLayer = () => {
  const { boardInfo, boardMouseDownHandler, boardMouseUpHandler, boardMouseMoveHandler, boardDragMoveHandler } = useCircuitBoard(
    useShallow((state) => ({
      boardInfo: state.boardInfo,

      // event
      boardMouseDownHandler: state.boardMouseDownHandler,
      boardMouseUpHandler: state.boardMouseUpHandler,
      boardMouseMoveHandler: state.boardMouseMoveHandler,
      boardDragMoveHandler: state.boardDragMoveHandler,
    }))
  );

  useEffect(() => {
    console.warn("ComponentLayer rendering...");
  });

  // View order
  // GridLayer -> GridPointLayer -> Cables -> Cabling Cable -> Component -> ConnectorPin -> ComponentFrame

  return (
    <Layer onMouseDown={boardMouseDownHandler} onMouseUp={boardMouseUpHandler} onMouseMove={boardMouseMoveHandler} onDragMove={boardDragMoveHandler}>
      {/* SizedBox */}
      <Rect width={boardInfo.width} height={boardInfo.height} />

      <Cables />
      <Cabling />

      {/* Collections */}
      <Components />

      {/* Frame */}
    </Layer>
  );
};

export default ComponentLayer;
