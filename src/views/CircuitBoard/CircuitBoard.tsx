import { Stage } from "react-konva";
import GridLayer from "./Layers/GridLayes";
import useCircuitBoard from "../../stores/useCircuitBoard";
import ComponentLayer from "./Layers/ComponentLayer";
import GridPointLayer from "./Layers/GridPointLayer";
import { useEffect, useRef } from "react";
import Konva from "konva";
import SimpleBox from "./Collections/SimpleBox";
import { CollectionType } from "../../models/_Types";
import PositionModel from "../../models/PositionModel";
import ComponentModel from "../../models/ComponentModel";
import Power from "./Collections/Power";
import Switch from "./Collections/Switch";
import LED from "./Collections/LED";

const CircuitBoard = () => {
  const { engine, boardInfo, rootDropHandler, rootDragOverHandler } = useCircuitBoard.getState();

  const stageRef = useRef<Konva.Stage>(null);

  // BOARD INITIAL
  useEffect(() => {
    engine.setStage(stageRef.current!);

    stageRef.current?.container().addEventListener("dragover", (e) => e.preventDefault());

    stageRef.current?.container().addEventListener("drop", rootDropHandler);

    stageRef.current?.container().addEventListener("dragover", rootDragOverHandler);

    // listen to state.mode changes
    useCircuitBoard.subscribe(
      (state) => state.mode,
      (mode) => {
        const container = engine.getStage().container();
        switch (mode) {
          case "editing":
            container.className = "cursor-editing";
            break;

          case "removing":
            container.className = "cursor-removing";
            break;

          case "running":
            container.className = "cursor-running";
            break;
        }
      }
    );
  }, []);

  return (
    <Stage className="cursor-editing" id="circuit_board" ref={stageRef} width={boardInfo.width} height={boardInfo.height}>
      <GridLayer />
      <GridPointLayer />
      <ComponentLayer />
      {/* <InfoLayer /> */}
    </Stage>
  );
};

interface CircuitBoardCreateComponentProps {
  type: CollectionType;
  pos: PositionModel;
}

CircuitBoard.CreateComponent = ({ type, pos }: CircuitBoardCreateComponentProps) => {
  const { addComponent } = useCircuitBoard.getState();

  switch (type) {
    case "SimpleBox":
      addComponent(SimpleBox.Create({ initialPos: pos }) as unknown as ComponentModel<never, never>);
      break;

    case "Power":
      addComponent(Power.Create({ initialPos: pos }) as unknown as ComponentModel<never, never>);
      break;

    case "Switch":
      addComponent(Switch.Create({ initialPos: pos }) as unknown as ComponentModel<never, never>);
      break;

    case "LED":
      addComponent(LED.Create({ initialPos: pos }) as unknown as ComponentModel<never, never>);
      break;
  }
};

export default CircuitBoard;
