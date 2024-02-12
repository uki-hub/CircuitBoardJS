import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import PositionModel from "../models/PositionModel";
import ComponentModel from "../models/ComponentModel";
import CircuitBoardEngine, { IdType, generateID, getPointerTargetInfo } from "../lib/CircuitBoardEngine";
import CablingSourceModel from "../models/CablingSourceModel";
import CableModel from "../models/CableModel";
import ComponentEventType from "../types/ComponentEventType";
import ConnectedSourceModel from "../models/ConnectedSourceModel";
import BoardInfoModel from "../models/BoardInfoModel";
import { KonvaEventObject } from "konva/lib/Node";
import PointerTargetInfoModel from "../models/PointerTargetInfoModel";

const _defaultBoard: BoardInfoModel = {
  width: 800,
  height: 600,
  gridSize: 20,
  cableSize: 4,
};

interface EngineState {
  engine: CircuitBoardEngine;
}

interface BoardState {
  boardInfo: BoardInfoModel;
}

interface PointerState {
  pointerPos: PositionModel;

  setPointerPos: (pos: PositionModel) => void;
}

interface GridPointState {
  showGridPoint: boolean;
  gridPointPos: PositionModel;
}

interface CabligState {
  isCabling: boolean;
  cablingSource?: CablingSourceModel;
  cablingFrom?: PositionModel;
  cablingTo?: PositionModel;
  cables: CableModel[];

  onStartCabling: (info: PointerTargetInfoModel) => void;
  onCabling: () => void;
  onStopCabling: (info: PointerTargetInfoModel) => void;
  removeCable: (cableId: string) => void;
  getCablingPos: () => number[];
}

interface ComponentFrameState {
  frameComponentId?: string;
  isFrameVisible: boolean;

  setOpenFrame: (componentId: string) => void;
  setCloseFrame: () => void;
}

interface ComponentsState {
  components: ComponentModel[];

  addComponent: (newComponent: ComponentModel) => void;
  removeComponent: (componentId: string) => void;
  onPinConnected: (componentId: string, source: ConnectedSourceModel) => void;
  onComponentEvent: (componentId: string, event: ComponentEventType) => void;
}

interface BoardEvent {
  mouseDownHandler: (e: KonvaEventObject<MouseEvent>) => void;
  mouseUpHandler: (e: KonvaEventObject<MouseEvent>) => void;
  mouseMoveHandler: (e: KonvaEventObject<MouseEvent>) => void;
}

type CircuitBoardState = EngineState & BoardState & PointerState & CabligState & GridPointState & ComponentFrameState & ComponentsState & BoardEvent;

// properties start with (get, set, add, on) is a function
const useCircuitBoard = create(
  immer<CircuitBoardState>((set, get) => ({
    engine: new CircuitBoardEngine(_defaultBoard),

    // *** BoardState ***
    boardInfo: _defaultBoard,

    // *** PointerState ***
    pointerPos: {
      x: 0,
      y: 0,
    },

    setPointerPos: (pos) => {
      const { boardInfo } = get();

      const xResult = Math.round(pos.x / boardInfo.gridSize) * boardInfo.gridSize;
      const yResult = Math.round(pos.y / boardInfo.gridSize) * boardInfo.gridSize;

      const posResult: PositionModel = {
        x: xResult,
        y: yResult,
      };

      set((state) => {
        state.pointerPos = pos;

        if (state.gridPointPos.x != posResult.x || state.gridPointPos.y != posResult.y) {
          state.gridPointPos = posResult;
        }
      });
    },

    // *** GridPointState ***
    showGridPoint: false,
    gridPointPos: {
      x: 0,
      y: 0,
    },

    // *** CabligState ***
    isCabling: false,
    cablingSource: undefined,
    cablingFrom: undefined,
    cablingTo: undefined,
    cables: [],

    onStartCabling: (info) => {
      const { gridPointPos, isCabling } = get();

      if (isCabling) return;

      const posStart = gridPointPos;

      set((state) => {
        state.isCabling = true;
        state.cablingFrom = posStart;
        state.cablingTo = posStart;
        state.cablingSource = {
          newCableId: generateID("cable"),
          fromCableId: info.cableId,
          fromPinId: info.pinId,
          fromComponentId: info.componentId,
          isFromCable: info.isComponent,
          isFromPin: info.isPin,
          isFromComponent: info.isComponent,
        };

        console.log("Cabling Source:", state.cablingSource);
      });
    },

    onCabling: () => {
      const { gridPointPos, isCabling } = get();

      if (!isCabling) return;

      const posEnd = gridPointPos;

      set((state) => {
        state.cablingTo = posEnd;
      });
    },

    onStopCabling: (info) => {
      const { gridPointPos, cablingSource, cablingFrom, cablingTo } = get();

      const posTarget = gridPointPos;

      set((state) => {
        state.cables.push({
          active: false,
          id: cablingSource?.newCableId!,
          isRoot: true,
          from: cablingFrom!,
          to: cablingTo!,
          cables: [],
        });

        state.isCabling = false;
        state.cablingTo = posTarget;
        state.cablingSource = undefined;
      });
    },

    removeCable: (cableId: string) => {},

    getCablingPos: () => {
      const { cablingFrom, cablingTo } = get();

      const pos: number[] = [];

      if (!cablingFrom) return pos;

      pos.push(cablingFrom.x, cablingFrom.y);

      if (!cablingTo) return pos;

      pos.push(cablingTo.x, cablingTo.y);

      return pos;
    },

    // *** ComponentFrameState ***
    frameComponentId: undefined,
    isFrameVisible: false,

    setOpenFrame: (componentId: string) => {
      set((state) => {
        state.isFrameVisible = true;
        state.frameComponentId = componentId;
      });
    },

    setCloseFrame: () => {
      set((state) => {
        state.isFrameVisible = false;
        state.frameComponentId = undefined;
      });
    },

    // *** ComponentsState ***
    components: [],

    addComponent: (newComponent: ComponentModel) => {},
    removeComponent: (componentId: string) => {},
    onPinConnected: (componentId: string, source: ConnectedSourceModel) => {},
    onComponentEvent: (componentId: string, event: ComponentEventType) => {},

    // *** BoardEvent ***
    mouseDownHandler: (e) => {
      const { onStartCabling } = get();

      const targetInfo = getPointerTargetInfo(e);

      onStartCabling(targetInfo);
    },

    mouseUpHandler: (e) => {
      const { onStopCabling } = get();

      const targetInfo = getPointerTargetInfo(e);

      // const pos = e.target.getStage()?.getPointerPosition();

      onStopCabling(targetInfo);
    },

    mouseMoveHandler: (e) => {
      const { setPointerPos, onCabling } = get();

      const pos = e.target.getStage()?.getPointerPosition();

      if (pos == null) return;

      setPointerPos({
        x: pos?.x,
        y: pos?.y,
      });

      onCabling();
    },
  }))
);

export default useCircuitBoard;
