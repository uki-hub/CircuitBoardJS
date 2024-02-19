import BoardInfoModel from "../models/BoardInfoModel";
import { v4 as uuidv4 } from "uuid";
import PointerTargetInfoModel from "../models/PointerTargetInfoModel";
import { KonvaEventObject } from "konva/lib/Node";
import PositionModel from "../models/PositionModel";
import useCircuitBoard from "../stores/useCircuitBoard";
import { ComponentType } from "../models/_Types";

class CircuitBoardEngine {
  constructor() {}

  // method
  run(): void {}
}

const generateID = (type: ComponentType): string => `${type}.${uuidv4().split("-")[0]}`;

const getClosetGrid = ({ boardInfo, pos }: { boardInfo: BoardInfoModel; pos: PositionModel }): PositionModel => {
  const xResult = Math.round(pos.x / boardInfo.gridSize) * boardInfo.gridSize;
  const yResult = Math.round(pos.y / boardInfo.gridSize) * boardInfo.gridSize;

  const posResult: PositionModel = {
    x: xResult,
    y: yResult,
  };

  return posResult;
};

const getPointerTargetInfo = (e: KonvaEventObject<MouseEvent>): PointerTargetInfoModel => {
  const { gridPointPos, cables, components } = useCircuitBoard.getState();

  // const pointerPos = e.target.getStage()?.getPointerPosition();

  const target = e.target.getStage()?.getIntersection({
    x: gridPointPos.x,
    y: gridPointPos.y,
    // x: pointerPos!.x,
    // y: pointerPos!.y
  });

  let id = target?.id() ?? "";
  let targetType: ComponentType = target?.getAttrs()["componentType"] as ComponentType;
  let componentId: string = "";

  if (targetType == "pin") componentId = target?.parent?.attrs["id"];

  //find by -1 y pos
  if (targetType == null) {
    const target2 = e.target.getStage()?.getIntersection({
      x: gridPointPos.x,
      y: gridPointPos.y - 1,
      // x: pointerPos!.x,
      // y: pointerPos!.y
    });

    id = target2?.id() ?? "";
    targetType = target2?.getAttrs()["componentType"] as ComponentType;
  }

  //find in state components list
  if (targetType == null) {
    //pin

    //cable
    if (targetType == null) {
      const filteredCables = cables.filter(
        (c) => (c.from.x == gridPointPos.x && c.from.y == gridPointPos.y) || (c.to.x == gridPointPos.x && c.to.y == gridPointPos.y)
      );

      const cable = filteredCables.pop();

      if (cable) {
        id = cable.id;
        targetType = "cable";
      }
    }
  }

  if (targetType == null) {
    id = "__board__";
    targetType = "board";
    componentId = "__board__";
  }

  return {
    id,
    targetType,
    componentId,
  };
};

export { generateID, getClosetGrid, getPointerTargetInfo };

export default CircuitBoardEngine;
