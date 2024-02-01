import BoardInfoModel from "../models/BoardInfoModel";
import CableModel from "../models/CableModel";
import ComponentModel from "../models/ComponentModel";

class CircuitBoardEngine {
  private _boardInfo: BoardInfoModel;

  private _components: ComponentModel[] = [] as const;
  private _cables: CableModel[] = [] as const;

  constructor(boardInfo: BoardInfoModel) {
    this._boardInfo = boardInfo;
  }

  // getter
  public get boardInfo(): BoardInfoModel {
    return structuredClone(this._boardInfo);
  }

  public get components(): ComponentModel[] {
    return structuredClone(this._components);
  }

  public get cables(): CableModel[] {
    return structuredClone(this._cables);
  }

  // method
  run(): void {

  }

  
}

export default CircuitBoardEngine;
