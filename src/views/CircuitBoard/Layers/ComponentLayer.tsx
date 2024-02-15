import { useEffect } from "react";
import { Layer, Line, Rect } from "react-konva";
import useCircuitBoard from "../../../stores/useCircuitBoard";
import { useShallow } from "zustand/react/shallow";
import Cable from "../Components/Cable";
import SimpleBox from "../Collections/SimpleBox";

const ComponentLayer = () => {
  const { boardInfo, cablingSource, getCablingPos, mouseDownHandler, mouseUpHandler, mouseMoveHandler, cables } = useCircuitBoard(
    useShallow((state) => ({
      boardInfo: state.boardInfo,

      // cabling
      isCabling: state.isCabling,
      cablingFrom: state.cablingFrom,
      cablingTo: state.cablingTo,
      cablingSource: state.cablingSource,
      cables: state.cables,

      getCablingPos: state.getCablingPos,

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
      
      {/* Cables */}
      {cables.map((c, i) => (
        <Cable key={`cable-${i}`} id={c.id} points={[c.from!.x, c.from!.y, c.to!.x, c.to!.y]} />
      ))}
      
      {/* Cabling cable */}
      {<Line id={cablingSource?.newCableId} points={getCablingPos()} stroke="orange" strokeWidth={boardInfo.lineSize + 1} />}

      {/* Collections */}
      <SimpleBox.Create />
    </Layer>
  );
};

export default ComponentLayer;
