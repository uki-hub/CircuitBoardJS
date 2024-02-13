import { useEffect } from "react";
import { Layer, Line, Rect } from "react-konva";
import useCircuitBoard from "../../../stores/useCircuitBoard";
import { useShallow } from "zustand/react/shallow";
import Cable from "../Components/Cable";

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

  return (
    <Layer onMouseDown={mouseDownHandler} onMouseUp={mouseUpHandler} onMouseMove={mouseMoveHandler}>
      <Rect width={boardInfo.width} height={boardInfo.height} />
      {cables.map((c, i) => (
        <Cable key={`cable-${i}`} id={c.id} points={[c.from!.x, c.from!.y, c.to!.x, c.to!.y]} cableSize={boardInfo.cableSize} />
      ))}
      {<Line id={cablingSource?.newCableId} points={getCablingPos()} stroke="orange" strokeWidth={boardInfo.cableSize} />}
      <Rect componentType="component" x={80} y={80} width={40} height={40} id="component.uki" name="ukiname" fill="black" />
    </Layer>
  );
};

export default ComponentLayer;
