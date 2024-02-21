import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import PositionModel from "../models/PositionModel";
import ComponentModel from "../models/ComponentModel";
import CircuitBoardEngine, { generateID, getClosetGrid, getPointerTargetInfo } from "../lib/CircuitBoardEngine";
import CablingSourceModel from "../models/CablingSourceModel";
import CableModel from "../models/CableModel";
import ComponentEventType from "../types/ComponentEventType";
import ConnectedSourceModel from "../models/ConnectedSourceModel";
import BoardInfoModel from "../models/BoardInfoModel";
import { KonvaEventObject } from "konva/lib/Node";
import PointerTargetInfoModel from "../models/PointerTargetInfoModel";
import { parseDragPayload } from "../lib/Common";
import CollectionModel from "../models/CollectionModel";
import CircuitBoard from "../views/CircuitBoard/CircuitBoard";

const _defaultBoard: BoardInfoModel = {
  width: 800,
  height: 600,
  gridSize: 20,
  lineSize: 1,
};

interface EngineState {
  engine: CircuitBoardEngine;
}

interface BoardState {
  boardInfo: BoardInfoModel;
}

interface PointerState {
  pointerPos: PositionModel;
  __pointerTargetInfo?: PointerTargetInfoModel;

  setPointerPos: (pos: PositionModel) => void;
  __setPointerTargetInfo: (e: KonvaEventObject<MouseEvent>) => void;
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

  openFrame: (componentId: string) => void;
  closeFrame: () => void;
}

interface ComponentsState {
  components: ComponentModel[]; //cable and component in here, create component base class cableExtendBaseComponent

  addComponent: (newComponent: ComponentModel) => void;
  removeComponent: (componentId: string) => void;
  onPinConnected: (componentId: string, source: ConnectedSourceModel) => void;
  onComponentEvent: (componentId: string, event: ComponentEventType) => void;
}

interface BoardEvent {
  rootDragOverHandler: (e: DragEvent) => void;
  rootDropHandler: (e: DragEvent) => void;

  mouseDownHandler: (e: KonvaEventObject<MouseEvent>) => void;
  mouseUpHandler: (e: KonvaEventObject<MouseEvent>) => void;
  mouseMoveHandler: (e: KonvaEventObject<MouseEvent>) => void;

  componentClickHandler: (componentId: string) => void;
}

type CircuitBoardState = EngineState & BoardState & PointerState & CabligState & GridPointState & ComponentFrameState & ComponentsState & BoardEvent;

// properties start with (get, set, add, remove, on, open, close) is a function
const useCircuitBoard = create(
  immer<CircuitBoardState>((set, get) => ({
    engine: new CircuitBoardEngine(),

    // *** BoardState ***
    boardInfo: _defaultBoard,

    // *** PointerState ***
    pointerPos: {
      x: 0,
      y: 0,
    },
    __pointerTargetInfo: undefined,

    setPointerPos: (pos) => {
      const { boardInfo } = get();

      set((state) => {
        state.pointerPos = pos;

        const posResult = getClosetGrid({
          pos: pos,
          boardInfo: boardInfo,
        });

        if (state.gridPointPos.x != posResult.x || state.gridPointPos.y != posResult.y) {
          state.gridPointPos = posResult;
        }
      });
    },

    __setPointerTargetInfo: (e) => {
      const targetInfo = getPointerTargetInfo(e);

      set((state) => {
        state.__pointerTargetInfo = targetInfo;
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
          fromId: info.id,
          fromComponentType: info.targetType,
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
      const { isCabling, cablingSource, cablingFrom, cablingTo } = get();

      if (!isCabling) return;

      if(cablingFrom?.x == cablingTo?.x && cablingFrom?.y == cablingTo?.y) return;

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
        state.cablingFrom = undefined;
        state.cablingTo = undefined;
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

    openFrame: (componentId: string) => {
      set((state) => {
        state.isFrameVisible = true;
        state.frameComponentId = componentId;
      });
    },

    closeFrame: () => {
      set((state) => {
        state.isFrameVisible = false;
        state.frameComponentId = undefined;
      });
    },

    // *** ComponentsState ***
    components: [],

    addComponent: (newComponent: ComponentModel) => {
      set((state) => {
        state.components.push(newComponent);
      });
    },

    removeComponent: (componentId: string) => {},

    onPinConnected: (componentId: string, source: ConnectedSourceModel) => {},

    onComponentEvent: (componentId: string, event: ComponentEventType) => {},

    // *** BoardEvent ***
    mouseDownHandler: (e) => {
      document.getElementById("circuit_board")?.focus();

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
      const { setPointerPos, onCabling, __setPointerTargetInfo } = get();

      const pos = e.target.getStage()?.getPointerPosition();

      __setPointerTargetInfo(e);

      if (pos == null) return;

      setPointerPos({
        x: pos?.x,
        y: pos?.y,
      });

      onCabling();
    },

    rootDragOverHandler: (e) => {
      const { boardInfo, setPointerPos } = get();

      // const dropPos = getClosetGrid({
      //   boardInfo: boardInfo,
      //   pos: {
      //     x: e.layerX,
      //     y: e.layerY,
      //   },
      // });

      setPointerPos({
        x: e?.layerX,
        y: e?.layerY,
      });
    },

    rootDropHandler: (e) => {
      e.preventDefault();

      const { boardInfo } = get();

      const payloadRaw = e.dataTransfer?.getData("dragData");

      if (payloadRaw == undefined) return;

      const payload = parseDragPayload<CollectionModel>(payloadRaw);

      const dropPos = getClosetGrid({
        boardInfo: boardInfo,
        pos: {
          x: e.layerX,
          y: e.layerY,
        },
      });

      switch (payload.source) {
        case "collection":
          CircuitBoard.CreateComponent({ type: payload.payload.type, pos: dropPos });
          break;
      }
    },

    componentClickHandler: (componentId) => {
      const { frameComponentId, closeFrame, openFrame } = get();

      closeFrame();

      if (frameComponentId != componentId) openFrame(componentId);
    },
  }))
);

export default useCircuitBoard;
