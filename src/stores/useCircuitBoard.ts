import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import ComponentModel from "../models/ComponentModel";
import ConnectedSourceModel from "../models/ConnectedSourceModel";
import BoardInfoModel from "../models/BoardInfoModel";
import { parseDragPayload } from "../lib/Common";
import CollectionModel from "../models/CollectionModel";
import CircuitBoard from "../views/CircuitBoard/CircuitBoard";
import CircuitBoardEngine from "../lib/CircuitBoardEngine";
import CircuitBoardState from "./useCircuitBoardState";
import Konva from "konva";
import ConnectedPinModel from "../models/ConnectedPinModel";
import { ComponentEventType } from "../models/_Types";
import { CircuitRunner } from "../lib/CircuitRunner";

const _defaultBoard: BoardInfoModel = {
  width: 800,
  height: 600,
  gridSize: 20,
  lineSize: 1,
};

// properties start with (get, set, add, remove, on, open, close) is a function
const useCircuitBoard = create(
  immer<CircuitBoardState>((set, get) => ({
    // *** EngineState ***
    engine: new CircuitBoardEngine(_defaultBoard),

    // *** BoardState ***
    boardInfo: _defaultBoard,
    resetBoardActivities: () => {
      //reset all activities
      set((state) => {
        state.showGridPoint = true;
        state.isCabling = false;
        state.isFrameVisible = false;
        state.cablingSource = undefined;
        state.frameComponentId = undefined;
        state.cablingFrom = undefined;
        state.cablingTo = undefined;
      });
    },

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
    showGridPoint: true,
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

    onStartCabling: (targetInfo) => {
      const { engine, gridPointPos, isCabling, showGridPoint, isRunning } = get();

      if (isCabling || !showGridPoint || isRunning) return;

      if (targetInfo.targetType == "component" || targetInfo.targetType == "frame") return;

      const posStart = gridPointPos;

      set((state) => {
        state.isCabling = true;
        state.cablingFrom = posStart;
        state.cablingTo = posStart;
        state.cablingSource = {
          newCableId: engine.generateID("cable"),
          type: targetInfo.targetType,
          id: targetInfo.id,
          fromComponentId: targetInfo.componentId,
        };
      });
    },

    onCabling: () => {
      const { gridPointPos, isCabling, isRunning } = get();

      if (!isCabling || isRunning) return;

      const posEnd = gridPointPos;

      set((state) => {
        state.cablingTo = posEnd;
      });
    },

    onStopCabling: (targetInfo) => {
      const { isCabling, cablingSource, cablingFrom, cablingTo, cables, resetBoardActivities, components, isRunning } = get();

      if (!isCabling || isRunning) return;

      if (targetInfo.targetType == "component" || targetInfo.targetType == "frame") return;

      if (cablingFrom?.x == cablingTo?.x && cablingFrom?.y == cablingTo?.y) return;

      set((state) => {
        state.isCabling = false;

        const connectedCables: string[] = [];

        const connectedPins: ConnectedPinModel[] = [];

        // FROM - handle cable source
        switch (cablingSource?.type) {
          case "cable": // connect new cable to cable source
            const cableSourceIndex = cables.findIndex((c) => c.id == cablingSource.id);

            connectedCables.push(state.cables[cableSourceIndex].id);

            // add connected cable to cable source
            state.cables[cableSourceIndex].connectedCableIds.push(cablingSource!.newCableId);
            break;

          case "pin":
            const componentSourceIndex = components.findIndex((c) => c.id == cablingSource.fromComponentId);
            const componentSource = components[componentSourceIndex];
            const pinSourceIndex = componentSource.pins.findIndex((p) => p.id == cablingSource.id);

            // add connnected source to pin of component source
            state.components[componentSourceIndex].pins[pinSourceIndex].connectedSources.push({
              cableId: cablingSource.newCableId,
              connectedBy: "from",
            });

            connectedPins.push({
              id: state.components[componentSourceIndex].pins[pinSourceIndex].id,
              componentId: state.components[componentSourceIndex].id,
            });
            break;
        }

        // TO - handle cable target
        switch (targetInfo.targetType) {
          case "cable": // connect new cable to cable target
            const cableTargetIndex = cables.findIndex((c) => c.id == targetInfo.id);

            connectedCables.push(state.cables[cableTargetIndex].id);

            // add connected cable to cable target
            state.cables[cableTargetIndex].connectedCableIds.push(cablingSource!.newCableId);
            break;

          case "pin":
            const componentTargetIndex = components.findIndex((c) => c.id == targetInfo.componentId);
            const componentTarget = components[componentTargetIndex];
            const pinTargetIndex = componentTarget.pins.findIndex((p) => p.id == targetInfo.id);

            // add connect souce to pin of component target
            state.components[componentTargetIndex].pins[pinTargetIndex].connectedSources.push({
              cableId: cablingSource!.newCableId,
              connectedBy: "to",
            });

            connectedPins.push({
              id: state.components[componentTargetIndex].pins[pinTargetIndex].id,
              componentId: state.components[componentTargetIndex].id,
            });
            break;
        }

        //handle if from and to componentType is pin
        //insert from pin and to pin into connectedPins
        state.cables.push({
          id: cablingSource?.newCableId!,
          from: cablingFrom!,
          to: cablingTo!,
          connectedCableIds: connectedCables,
          connectedPins: connectedPins,
        });
      });

      resetBoardActivities();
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
        state.showGridPoint = false;

        state.isFrameVisible = true;
        state.frameComponentId = componentId;
      });
    },

    closeFrame: () => {
      set((state) => {
        state.showGridPoint = true;

        state.isFrameVisible = false;
        state.frameComponentId = undefined;
      });
    },

    // *** ComponentsState ***
    components: [],

    addComponent: (newComponent: ComponentModel) => {
      const { resetBoardActivities, isRunning } = get();

      if (isRunning) return;

      resetBoardActivities();

      set((state) => {
        state.components.push(newComponent);
      });
    },

    removeComponent: (componentId: string) => {},

    onPinConnected: (componentId: string, source: ConnectedSourceModel) => {},

    onComponentEvent: (componentId: string, event: ComponentEventType) => {},

    updateComponentInfo: (componentId, data) => {
      const { components, updateComponentConnectedCables } = get();

      const componentIndex = components.findIndex((c) => c.id == componentId);

      let updatedComponent = components[componentIndex];

      updatedComponent = {
        ...updatedComponent,
        displayName: data.displayName ?? updatedComponent.displayName,
        pos: data.pos ?? updatedComponent.pos,
      };

      set((state) => {
        state.components[componentIndex] = updatedComponent;
      });

      updateComponentConnectedCables(updatedComponent.id, true); // this only update from engine but the state is not updated
    },

    updateComponentConnectedCables: (componentId, updateState = false) => {
      const { engine, components, cables } = get();

      const component = components.find((c) => c.id == componentId)!;

      for (let i = 0; i < component.pins.length; i++) {
        const pin = component.pins[i];

        if (pin.connectedSources.length == 0) continue;

        for (let j = 0; j < pin.connectedSources.length; j++) {
          const connectedSource = pin.connectedSources[j];

          const cableIndex = cables.findIndex((c) => c.id == connectedSource.cableId);

          const pinPos = engine.getPinPos(pin.id);

          const cable = engine.getComponent(cables[cableIndex].id)! as Konva.Line;
          const cablePoints = cable.points();

          switch (connectedSource.connectedBy) {
            case "from":
              cable.points([pinPos.x, pinPos.y, cablePoints[2], cablePoints[3]]);
              break;

            case "to":
              cable.points([cablePoints[0], cablePoints[1], pinPos.x, pinPos.y]);
              break;
          }

          if (updateState) {
            set((state) => {
              state.cables[cableIndex][connectedSource.connectedBy] = pinPos;
            });
          }
        }
      }
    },

    updateComponentState: (componentId, updatedState) => {
      const { components } = get();

      const componentIndex = components.findIndex((c) => c.id == componentId);

      set((state) => {
        state.components[componentIndex].state = updatedState as never;
      });
    },

    rotateComponent: (componentId, rotateBy) => {
      const { engine, components, updateComponentConnectedCables } = get();

      const componentIndex = components.findIndex((c) => c.id == componentId);

      const rotateResult = engine.rotateComponent(componentIndex, rotateBy);

      console.log(rotateResult);

      set((state) => {
        state.components[componentIndex].pos = {
          x: rotateResult.x,
          y: rotateResult.y,
        };

        state.components[componentIndex].rotation = rotateResult.rotation;
      });

      updateComponentConnectedCables(componentId);
    },

    // *** RunningState ***
    isRunning: false,
    run: () => {
      // set((state) => {
      //   state.isRunning = true;
      // });
      CircuitRunner();
    },

    stop: () => {
      set((state) => {
        state.isRunning = false;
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

      if (stage == null) return;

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

      const { engine, isRunning } = get();

      if (isRunning) return;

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
      const { frameComponentId, openFrame, isCabling, isRunning } = get();

      if (isCabling || isRunning) return;

      if (frameComponentId != componentId) openFrame(componentId);
    },

    componentDragMoveHandler: (componentId) => {
      const { engine, updateComponentConnectedCables, isRunning } = get();

      if (isRunning) return;

      const componentPos = engine.getComponentPos(componentId);
      const gridPos = engine.calculateClosetGrid(componentPos);

      engine.getComponent(componentId)?.setPosition(gridPos);
      updateComponentConnectedCables(componentId);
    },

    componentDragEndHandler: (componentId) => {
      const { engine, updateComponentInfo, isRunning } = get();

      if (isRunning) return;

      const componentPos = engine.getComponentPos(componentId);
      const gridPos = engine.calculateClosetGrid(componentPos);

      engine.getComponent(componentId)?.setPosition(gridPos);

      updateComponentInfo(componentId, { pos: gridPos });
    },

    pinMouseUpHandler: (_) => {},
  }))
);

export default useCircuitBoard;
