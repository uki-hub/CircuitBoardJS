import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import PositionModel from "../models/PositionModel";
import ComponentModel from "../models/ComponentModel";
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
import CircuitBoardEngine from "../lib/CircuitBoardEngine";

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
  __setPointerTargetInfo: () => void;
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

  updateComponentInfo: (componentId: string, data: { displayName?: string; pos?: PositionModel }) => void;
}

interface BoardEvent {
  rootDragOverHandler: (e: DragEvent) => void;
  rootDropHandler: (e: DragEvent) => void;

  boardMouseDownHandler: (e: KonvaEventObject<MouseEvent>) => void;
  boardMouseUpHandler: (e: KonvaEventObject<MouseEvent>) => void;
  boardMouseMoveHandler: (e: KonvaEventObject<MouseEvent>) => void;
  boardDragMoveHandler: (e: KonvaEventObject<DragEvent>) => void;

  componentClickHandler: (componentId: string) => void;
  componentDragMoveHandler: (componentId: string) => void;
  componentDragEndHandler: (componentId: string) => void;
}

type CircuitBoardState = EngineState & BoardState & PointerState & CabligState & GridPointState & ComponentFrameState & ComponentsState & BoardEvent;

// properties start with (get, set, add, remove, on, open, close) is a function
const useCircuitBoard = create(
  immer<CircuitBoardState>((set, get) => ({
    // *** EngineState ***
    engine: new CircuitBoardEngine(_defaultBoard),

    // *** BoardState ***
    boardInfo: _defaultBoard,

    // *** PointerState ***
    pointerPos: {
      x: 0,
      y: 0,
    },
    __pointerTargetInfo: undefined,

    setPointerPos: (pos) => {
      const { engine } = get();

      set((state) => {
        state.pointerPos = pos;

        const posResult = engine.calculateClosetGrid(pos);

        if (state.gridPointPos.x != posResult.x || state.gridPointPos.y != posResult.y) {
          state.gridPointPos = posResult;
        }
      });
    },

    __setPointerTargetInfo: () => {
      const { engine } = get();

      const targetInfo = engine.getPointerTargetInfo();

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
      const { engine, gridPointPos, isCabling, isFrameVisible } = get();

      if (isCabling || isFrameVisible) return;

      if (info.targetType == "component" || info.targetType == "frame") return;

      const posStart = gridPointPos;

      set((state) => {
        state.isCabling = true;
        state.cablingFrom = posStart;
        state.cablingTo = posStart;
        state.cablingSource = {
          newCableId: engine.generateID("cable"),
          fromId: info.id,
          fromComponentType: info.targetType,
        };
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

      if (info.targetType == "component" || info.targetType == "frame") return;

      if (cablingFrom?.x == cablingTo?.x && cablingFrom?.y == cablingTo?.y) return;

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

    updateComponentInfo: (componentId, info) => {
      const { components } = get();

      const i = components.findIndex((c) => c.id == componentId);

      if (i == -1) return;

      let updatedComponent = components[i];

      updatedComponent = {
        ...updatedComponent,
        displayName: info.displayName ?? updatedComponent.displayName,
        pos: info.pos ?? updatedComponent.pos,
      };

      set((state) => {
        state.components[i] = updatedComponent;
      });
    },

    // *** BoardEvent ***
    boardMouseDownHandler: (_) => {
      document.getElementById("circuit_board")?.focus();

      const { engine, onStartCabling } = get();

      const targetInfo = engine.getPointerTargetInfo();

      onStartCabling(targetInfo);
    },

    boardMouseUpHandler: (_) => {
      const { engine, onStopCabling } = get();

      const targetInfo = engine.getPointerTargetInfo();

      onStopCabling(targetInfo);
    },

    boardMouseMoveHandler: (_) => {
      const { engine, setPointerPos, onCabling, __setPointerTargetInfo } = get();

      const stage = engine.getStage();

      if(stage == null) return;

      const pos = stage.getPointerPosition();

      __setPointerTargetInfo();

      if (pos == null) return;

      setPointerPos(pos);

      onCabling();
    },

    boardDragMoveHandler: (_) => {
      const { engine, setPointerPos } = get();

      const pos = engine.getStage().getPointerPosition();

      if (pos == null) return;

      setPointerPos(pos);
    },

    rootDragOverHandler: (e) => {
      const { boardInfo, setPointerPos } = get();

      // const dropPos = calculateClosetGrid({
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

      const { engine } = get();

      const payloadRaw = e.dataTransfer?.getData("dragData");

      if (payloadRaw == undefined) return;

      const payload = parseDragPayload<CollectionModel>(payloadRaw);

      const dropPos = engine.calculateClosetGrid({
        x: e.layerX,
        y: e.layerY,
      });

      switch (payload.source) {
        case "collection":
          CircuitBoard.CreateComponent({ type: payload.payload.type, pos: dropPos });
          break;
      }
    },

    componentClickHandler: (componentId) => {
      const { frameComponentId, closeFrame, openFrame, isCabling } = get();

      if (isCabling) return;

      closeFrame();

      if (frameComponentId != componentId) openFrame(componentId);
    },

    componentDragMoveHandler: (componentId) => {
      const { engine } = get();

      const componentPos = engine.getComponentPos(componentId);
      const gridPos = engine.calculateClosetGrid(componentPos);

      engine.getComponent(componentId)?.setPosition(gridPos);
    },

    componentDragEndHandler: (componentId) => {
      const { engine, updateComponentInfo } = get();

      const componentPos = engine.getComponentPos(componentId);
      const gridPos = engine.calculateClosetGrid(componentPos);

      engine.getComponent(componentId)?.setPosition(gridPos);

      updateComponentInfo(componentId, { pos: gridPos });
    },
  }))
);

export default useCircuitBoard;
