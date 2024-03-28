import BoardInfoModel from "../models/BoardInfoModel";
import { v4 as uuidv4 } from "uuid";
import PointerTargetInfoModel from "../models/PointerTargetInfoModel";
import PositionModel from "../models/PositionModel";
import useCircuitBoard from "../stores/useCircuitBoard";
import { ComponentType, RotateByType } from "../models/_Types";
import Konva from "konva";
import RotationModel from "../models/RotationModel";
  
class CircuitBoardEngine {
  // PRIVATE PROPERTY
  #_stage!: Konva.Stage;

  // PUBLIC PROPERTY
  boardInfo: BoardInfoModel;

  constructor(boardInfo: BoardInfoModel) {
    this.boardInfo = boardInfo;
  }

  // GETTER
  getStage = (): Konva.Stage => this.#_stage;

  // PRIVATE METHOD
  #_getTargetByPos = (pos: PositionModel): PointerTargetInfoModel => {
    const { cables } = useCircuitBoard.getState();

    const target = this.#_stage.getIntersection(pos);

    let id = target?.id() ?? "";
    let targetType: ComponentType = target?.getAttrs()["componentType"] as ComponentType;
    let componentId: string | undefined = undefined;

    if (targetType == "pin") componentId = target?.parent?.parent?.attrs["id"];

    //find by -1y pos
    if (targetType == null) {
      const target2 = this.#_stage.getIntersection({
        x: pos.x,
        y: pos.y - 1,
      });

      id = target2?.id() ?? "";
      targetType = target2?.getAttrs()["componentType"] as ComponentType;
    }

    //find by -1x pos
    if (targetType == null) {
      const target2 = this.#_stage.getIntersection({
        x: pos.x - 1,
        y: pos.y,
      });

      id = target2?.id() ?? "";
      targetType = target2?.getAttrs()["componentType"] as ComponentType;
    }

    //find in state cable list
    if (targetType == null) {
      const filteredCables = cables.filter((c) => (c.from.x == pos.x && c.from.y == pos.y) || (c.to.x == pos.x && c.to.y == pos.y));

      const cable = filteredCables.pop();

      if (cable) {
        id = cable.id;
        targetType = "cable";
      }
    }

    if (targetType == null) {
      id = "__board__";
      targetType = "board";
    }

    return {
      id,
      targetType,
      componentId,
    };
  };

  // PUBLIC METHOD
  run() {}

  setStage = (stage: Konva.Stage) => (this.#_stage = stage);

  //make a function to listen state.mode changes

  generateID = (type: ComponentType): string => `${type}.${uuidv4().split("-")[0]}`;

  calculateClosetGrid = (pos: PositionModel): PositionModel => {
    const xResult = Math.round(pos.x / this.boardInfo.gridSize) * this.boardInfo.gridSize;
    const yResult = Math.round(pos.y / this.boardInfo.gridSize) * this.boardInfo.gridSize;

    const posResult: PositionModel = {
      x: xResult,
      y: yResult,
    };

    return posResult;
  };

  getPointerTargetInfo = (): PointerTargetInfoModel => {
    const { gridPointPos, pointerPos } = useCircuitBoard.getState();

    let targetInfo: PointerTargetInfoModel;

    //by grid
    targetInfo = this.#_getTargetByPos(gridPointPos);

    // // by pointer
    // if (targetInfo.targetType == "board") targetInfo = _getTargetByPos(stage, pointerPos);

    return targetInfo;
  };

  getComponent = (id: string) => this.#_stage.findOne(`#${id}`);

  getComponentPos = (id: string): PositionModel => {
    const component = this.getComponent(id);

    return component!.getPosition();
  };

  getPinPos = (id: string): PositionModel => {
    const component = this.getComponent(id);

    return component!.getAbsolutePosition();
  };

  rotateComponent = (componentIndex: number, rotateBy: RotateByType): RotationModel => {
    const { components } = useCircuitBoard.getState();

    const component = components[componentIndex];

    let rotation = component.rotation >= 360 ? 0 : component.rotation;

    const degToRad = (angle: number) => (angle / 180) * Math.PI;

    const centerRad = degToRad(rotation || 0);

    const centerPos: PositionModel = {
      x: component.pos.x + (component.width / 2) * Math.cos(centerRad) + (component.height / 2) * Math.sin(-centerRad),
      y: component.pos.y + (component.height / 2) * Math.cos(centerRad) + (component.width / 2) * Math.sin(centerRad),
    };

    const angleRad = degToRad(rotateBy);
    const x = Math.round(centerPos.x + (component.pos.x - centerPos.x) * Math.cos(angleRad) - (component.pos.y - centerPos.y) * Math.sin(angleRad));
    const y = Math.round(centerPos.y + (component.pos.x - centerPos.x) * Math.sin(angleRad) + (component.pos.y - centerPos.y) * Math.cos(angleRad));

    return {
      x,
      y,
      rotation: (rotation + rotateBy) as RotateByType,
    };
  };
}

export default CircuitBoardEngine;
