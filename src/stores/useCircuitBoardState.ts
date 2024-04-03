import { KonvaEventObject } from "konva/lib/Node";
import CircuitBoardEngine from "../lib/CircuitBoardEngine";
import BoardInfoModel from "../models/BoardInfoModel";
import CableModel from "../models/CableModel";
import CablingSourceModel from "../models/CablingSourceModel";
import ComponentModel from "../models/ComponentModel";
import ConnectedSourceModel from "../models/ConnectedSourceModel";
import PointerTargetInfoModel from "../models/PointerTargetInfoModel";
import PositionModel from "../models/PositionModel";
import { BoardModeType, ComponentEventType, RotateByType } from "../models/_Types";
import BaseComponentStateModel from "../models/BaseComponentStateModel";

export interface GetterState {
  getComponentIndex: (componentId: string) => number;
  getPinIndex: (pinId: string, props: { componentId?: string; componentIndex?: number }) => number;
  getCableIndex: (cableId: string) => number;
  getComponent: (componentId: string) => ComponentModel;
  getComponentByIndex: (componentIndex: number) => ComponentModel;
}

export interface EngineState {
  engine: CircuitBoardEngine;
}

export interface BoardState {
  mode: BoardModeType;
  boardInfo: BoardInfoModel;
  clear: () => void;
  resetBoardActivities: () => void;

  editMode: () => void;

  runMode: () => void;
  stopRunMode: () => void;

  removeMode: () => void;
  stopRemoveMode: () => void;
}

export interface PointerState {
  pointerPos: PositionModel;
  pointerTargetInfo?: PointerTargetInfoModel;

  setPointerPos: (pos: PositionModel) => void;
  setPointerTargetInfo: () => void;
}

export interface GridPointState {
  showGridPoint: boolean;
  gridPointPos: PositionModel;
}

export interface CabligState {
  isCabling: boolean;
  cablingSource?: CablingSourceModel;
  cablingFrom?: PositionModel;
  cablingTo?: PositionModel;
  cables: CableModel[];

  onStartCabling: (targetInfo: PointerTargetInfoModel) => void;
  onCabling: () => void;
  onStopCabling: (targetInfo: PointerTargetInfoModel) => void;
  removeCable: (cableId: string) => void;
  getCablingPos: () => number[];
}

export interface ComponentFrameState {
  frameComponentId?: string;
  isFrameVisible: boolean;

  openFrame: (componentId: string) => void;
  closeFrame: () => void;
}

export interface ComponentsState {
  components: ComponentModel[];

  addComponent: (newComponent: ComponentModel) => void;
  removeComponent: (componentId: string) => void;
  onPinConnected: (componentId: string, source: ConnectedSourceModel) => void;
  onComponentEvent: (componentId: string, event: ComponentEventType) => void;

  updateComponentInfo: (componentId: string, data: { displayName?: string; pos?: PositionModel }) => void;
  updateComponentConnectedCables: (componentId: string, updateState?: boolean) => void;
  updateComponentState: <S extends BaseComponentStateModel = never>(componentId: string, updatedState: S) => void;
  rotateComponent: (componentId: string, rotateBy: RotateByType) => void;
}

export interface RunningState {
  initialComponentStates: BaseComponentStateModel[];
}

export interface Events {
  rootDragOverHandler: (e: DragEvent) => void;
  rootDropHandler: (e: DragEvent) => void;

  boardMouseDownHandler: (e: KonvaEventObject<MouseEvent>) => void;
  boardMouseUpHandler: (e: KonvaEventObject<MouseEvent>) => void;
  boardMouseMoveHandler: (e: KonvaEventObject<MouseEvent>) => void;
  boardDragMoveHandler: (e: KonvaEventObject<DragEvent>) => void;

  componentClickHandler: (componentId: string) => void;
  componentDragMoveHandler: (componentId: string) => void;
  componentDragEndHandler: (componentId: string) => void;

  pinMouseUpHandler: ({ pinId, componentId }: { pinId: string; componentId: string }) => void;

  // move clickHandler function in BaseComponent to here
  // removingComponentClickHandler: (componentId: string) => void;
  // runningComponentClickHandler: (componentId: string) => void;
}

type CircuitBoardState = EngineState &
  GetterState &
  BoardState &
  PointerState &
  CabligState &
  GridPointState &
  ComponentFrameState &
  ComponentsState &
  RunningState &
  Events;

export default CircuitBoardState;
