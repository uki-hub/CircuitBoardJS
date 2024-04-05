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
import { subscribeWithSelector } from "zustand/middleware";

const _defaultBoard: BoardInfoModel = {
  width: 800,
  height: 600,
  gridSize: 20, //if this changed then u need to change the whole component collection dimension 
  lineSize: 1,
};

// properties start with (get, set, add, remove, on, open, close) is a function
const useCircuitBoard = create(
  subscribeWithSelector(
    immer<CircuitBoardState>((set, get) => ({
      // *** GetterState ***
      getComponentIndex: (componentId) => {
        const { components } = get();

        try {
          const index = components.findIndex((c) => c.id == componentId);

          if (index == -1) throw new Error();

          return index;
        } catch {
          const error = `getComponentIndex not found (${componentId})`;

          console.error(error);

          throw new Error(error);
        }
      },
      getPinIndex: (pinId, { componentId, componentIndex }) => {
        const { components, getComponentIndex } = get();

        try {
          if (componentId == undefined && componentIndex == undefined) throw new Error("1");

          let cIndex = componentIndex ?? getComponentIndex(componentId!);

          const pinIndex = components[cIndex].pins.findIndex((p) => p.id == pinId);

          if (pinIndex == -1) throw new Error();

          return pinIndex;
        } catch (e) {
          if (e == "1") console.error(`getPinIndex(${pinId}, {${componentId}, ${componentIndex}}) Check parameters`);

          const error = `getPinIndex not found getPinIndex(${pinId}, {${componentId}, ${componentIndex}})`;

          console.error(error);

          throw new Error(error);
        }
      },
      getCableIndex: (cableId) => {
        const { cables } = get();

        try {
          const index = cables.findIndex((c) => c.id == cableId);

          if (index == -1) throw new Error();

          return index;
        } catch {
          const error = `getCableIndex not found (${cableId})`;

          console.error(error);
          console.log(cables);

          throw new Error(error);
        }
      },
      getComponent: (componentId) => {
        const { components, getComponentIndex } = get();

        try {
          const component = components[getComponentIndex(componentId)];

          if (!component) throw new Error();

          return component;
        } catch {
          const error = `getComponent not found (${componentId})`;

          console.error(error);
          console.log(components);

          throw new Error(error);
        }
      },
      getComponentByIndex: (componentIndex) => {
        const { components } = get();

        try {
          const component = components[componentIndex];

          if (!component) throw new Error();

          return component;
        } catch {
          const error = `getComponentByIndex not found (${componentIndex})`;

          console.error(error);
          console.log(components);

          throw new Error(error);
        }
      },

      // *** EngineState ***
      engine: new CircuitBoardEngine(_defaultBoard),

      // *** BoardState ***
      mode: "editing",
      boardInfo: _defaultBoard,

      clear: () => {
        set((state) => {
          state.cables = [];
          state.components = [];
        });
      },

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

      editMode: () => {
        set((state) => {
          state.mode = "editing";
        });
      },

      removeMode: () => {
        set((state) => {
          state.mode = "removing";
        });
      },
      stopRemoveMode: () => {
        const { editMode } = get();

        editMode();
      },

      runMode: () => {
        const { components } = get();

        const initialStates = components.map((c) => c.state);

        set((state) => {
          state.mode = "running";
          state.initialComponentStates = initialStates;
        });

        CircuitRunner();
      },
      stopRunMode: () => {
        const { initialComponentStates } = get();

        set((state) => {
          state.mode = "editing";
          for (let i = 0; i < state.components.length; i++) {
            state.components[i].state = initialComponentStates[i] as never;
          }
        });
      },

      // *** PointerState ***
      pointerPos: {
        x: 0,
        y: 0,
      },
      pointerTargetInfo: undefined,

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

      setPointerTargetInfo: () => {
        const { engine, mode } = get();

        const targetInfoByGrid = engine.getPointerTargetInfo({ usePointerPos: mode == "removing" });

        set((state) => {
          state.pointerTargetInfo = targetInfoByGrid;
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
        const { engine, gridPointPos, isCabling, showGridPoint, mode } = get();

        if (isCabling || !showGridPoint || mode == "running" || mode == "removing") return;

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
        const { gridPointPos, isCabling, mode } = get();

        if (!isCabling || mode == "running" || mode == "removing") return;

        const posEnd = gridPointPos;

        set((state) => {
          state.cablingTo = posEnd;
        });
      },

      onStopCabling: (targetInfo) => {
        const { isCabling, cablingSource, cablingFrom, cablingTo, resetBoardActivities, mode, getCableIndex, getComponentIndex, getPinIndex } = get();

        if (!isCabling || mode == "running" || mode == "removing") return;

        if (targetInfo.targetType == "component" || targetInfo.targetType == "frame") return;

        if (cablingFrom?.x == cablingTo?.x && cablingFrom?.y == cablingTo?.y) return;

        set((state) => {
          state.isCabling = false;

          const connectedCables: string[] = [];

          const connectedPins: ConnectedPinModel[] = [];

          // FROM - handle cable source
          switch (cablingSource?.type) {
            case "cable": // connect new cable to cable source
              const cableSourceIndex = getCableIndex(cablingSource.id);

              connectedCables.push(state.cables[cableSourceIndex].id);

              // add connected cable to cable source
              state.cables[cableSourceIndex].connectedCableIds.push(cablingSource!.newCableId);
              break;

            case "pin":
              const componentSourceIndex = getComponentIndex(cablingSource.fromComponentId!);
              const pinSourceIndex = getPinIndex(cablingSource.id, { componentIndex: componentSourceIndex });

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
              const cableTargetIndex = getCableIndex(targetInfo.id);

              connectedCables.push(state.cables[cableTargetIndex].id);

              // add connected cable to cable target
              state.cables[cableTargetIndex].connectedCableIds.push(cablingSource!.newCableId);
              break;

            case "pin":
              const componentTargetIndex = getComponentIndex(targetInfo.componentId!);
              const pinTargetIndex = getPinIndex(targetInfo.id, { componentIndex: componentTargetIndex });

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

      removeCable: (cableId: string) => {
        const { cables, components, getCableIndex, getComponentIndex, getPinIndex } = get();

        const deletedCableIndex = getCableIndex(cableId);
        const deletedCable = cables[deletedCableIndex];

        set((state) => {
          deletedCable.connectedCableIds.forEach((c) => {
            const connectedCableIndex = getCableIndex(c);
            const connectedCables = state.cables[connectedCableIndex].connectedCableIds;

            const deletedConnectedCableIndex = connectedCables.indexOf(deletedCable.id);

            state.cables[connectedCableIndex].connectedCableIds.splice(deletedConnectedCableIndex, 1);
          });

          deletedCable.connectedPins?.forEach((p) => {
            const componentIndex = getComponentIndex(p.componentId);

            const pinIndex = getPinIndex(p.id, { componentIndex: componentIndex });
            const pin = components[componentIndex].pins[pinIndex];

            const deletedConnectedSouceIndex = pin.connectedSources.findIndex((cs) => cs.cableId == deletedCable.id);

            state.components[componentIndex].pins[componentIndex].connectedSources.splice(deletedConnectedSouceIndex, 1);
          });

          state.cables.splice(deletedCableIndex, 1);
        });
      },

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
        const { frameComponentId, isCabling, mode } = get();

        if (isCabling || mode == "running" || mode == "removing") return;

        if (frameComponentId == componentId) return;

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
        const { resetBoardActivities, mode } = get();

        if (mode == "running" || mode == "removing") return;

        resetBoardActivities();

        set((state) => {
          state.components.push(newComponent);
        });
      },

      removeComponent: (componentId: string) => {
        const { closeFrame, getComponentIndex, getComponentByIndex, getCableIndex } = get();

        const deletedComponentIndex = getComponentIndex(componentId);
        const deletedComponent = getComponentByIndex(deletedComponentIndex);

        //pinId, cableId[]
        const connectedCables: Record<string, string[]> = {};

        deletedComponent.pins.forEach((p) => {
          p.connectedSources.forEach((cs) => {
            if (!connectedCables[p.id]) connectedCables[p.id] = [];

            connectedCables[p.id].push(cs.cableId);
          });
        });

        set((state) => {
          const pinIds = Object.keys(connectedCables);

          pinIds.forEach((p) => {
            connectedCables[p].forEach((c) => {
              const cableIndex = getCableIndex(c);

              const cpIndex = state.cables[cableIndex].connectedPins!.findIndex((cp) => cp.id == p);
              state.cables[cableIndex].connectedPins?.splice(cpIndex, 1);
            });
          });

          state.components.splice(deletedComponentIndex, 1);
        });

        closeFrame();
      },

      onPinConnected: (componentId: string, source: ConnectedSourceModel) => {},

      onComponentEvent: (componentId: string, event: ComponentEventType) => {},

      updateComponentInfo: (componentId, data) => {
        const { components, updateComponentConnectedCables, getComponentIndex } = get();

        const componentIndex = getComponentIndex(componentId);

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
        const { engine, cables, getComponent, getCableIndex } = get();

        const component = getComponent(componentId);

        for (let i = 0; i < component.pins.length; i++) {
          const pin = component.pins[i];

          if (pin.connectedSources.length == 0) continue;

          for (let j = 0; j < pin.connectedSources.length; j++) {
            const connectedSource = pin.connectedSources[j];

            const cableIndex = getCableIndex(connectedSource.cableId);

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
        const { getComponentIndex } = get();

        const componentIndex = getComponentIndex(componentId);

        set((state) => {
          state.components[componentIndex].state = updatedState as never;
        });
      },

      rotateComponent: (componentId, rotateBy) => {
        const { engine, updateComponentConnectedCables, getComponentIndex } = get();

        const componentIndex = getComponentIndex(componentId);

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
      initialComponentStates: [],

      // *** Events ***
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
        const { engine, setPointerPos, onCabling, setPointerTargetInfo } = get();

        const stage = engine.getStage();

        if (stage == null) return;

        const pos = stage.getPointerPosition();

        if (pos == null) return;

        setPointerPos(pos);

        setPointerTargetInfo();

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

        const { engine, mode } = get();

        if (mode == "running" || mode == "removing") return;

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
        const { mode, openFrame, removeComponent, updateComponentState, getComponent } = get();

        switch (mode) {
          case "editing":
            openFrame(componentId);
            break;

          case "removing":
            removeComponent(componentId);
            break;

          case "running":
            const { runningEvents, state } = getComponent(componentId);

            if (runningEvents && runningEvents.click) updateComponentState(componentId, runningEvents.click(state));
            break;
        }
      },

      componentDragMoveHandler: (componentId) => {
        const { engine, updateComponentConnectedCables, mode } = get();

        if (mode == "running" || mode == "removing") return;

        const componentPos = engine.getComponentPos(componentId);
        const gridPos = engine.calculateClosetGrid(componentPos);

        engine.getComponent(componentId)?.setPosition(gridPos);
        updateComponentConnectedCables(componentId);
      },

      componentDragEndHandler: (componentId) => {
        const { engine, updateComponentInfo, mode } = get();

        if (mode == "running" || mode == "removing") return;

        const componentPos = engine.getComponentPos(componentId);
        const gridPos = engine.calculateClosetGrid(componentPos);

        engine.getComponent(componentId)?.setPosition(gridPos);

        updateComponentInfo(componentId, { pos: gridPos });
      },

      pinMouseUpHandler: (_) => {},
    }))
  )
);

export default useCircuitBoard;
