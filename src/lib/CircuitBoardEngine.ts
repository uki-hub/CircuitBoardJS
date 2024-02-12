import BoardInfoModel from "../models/BoardInfoModel";
import CableModel from "../models/CableModel";
import ComponentModel from "../models/ComponentModel";
import { v4 as uuidv4 } from "uuid";
import PointerTargetInfoModel from "../models/PointerTargetInfoModel";
import { KonvaEventObject } from "konva/lib/Node";

class CircuitBoardEngine {
  private _boardInfo: BoardInfoModel;
  private _components: ComponentModel[] = [] as const;
  private _cables: CableModel[] = [] as const;

  constructor(boardInfo: BoardInfoModel) {
    this._boardInfo = boardInfo;
  }

  // method
  run(): void {}
}

type IdType = "cable" | "component" | "pin";

const generateID = (type: IdType): string => {
  return `${type}-${uuidv4().split("-")[0]}`;
};

const getPointerTargetInfo = (e: KonvaEventObject<MouseEvent>): PointerTargetInfoModel => {
  const targetAttr = e.target.getAttrs();

  const id = targetAttr.id;

  let cableId: string | undefined = undefined;
  let pinId: string | undefined = undefined;
  let componentId: string | undefined = undefined;

  let isCable = false;
  let isComponent = false;
  let isPin = false;

  if (id != null) {
    const idArr = id.split("-");

    const from: IdType = idArr[0] as IdType;

    isCable = from == "cable";
    isComponent = from == "component";
    isPin = from == "pin";

    if (isCable) cableId = id;

    if (isComponent) componentId = id;

    if (isPin) {
      pinId = id;

      componentId = idArr.slice(2, idArr.length - 1).join();
    }
  }

  return {
    cableId,
    pinId,
    componentId,
    isCable,
    isComponent,
    isPin,
  };
};

export type { IdType };

export { generateID, getPointerTargetInfo };

export default CircuitBoardEngine;
