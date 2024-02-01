import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import PositionModel from "../models/PositionModel";
import ComponentModel from "../models/ComponentModel";
import CircuitBoardEngine from "../lib/CircuitBoardEngine";
import CablingSourceModel from "../models/CablingSourceModel";
import CableModel from "../models/CableModel";
import CablingTargetModel from "../models/CablingTargetModel";
import ComponentEventType from "../types/ComponentEventType";
import ConnectedSourceModel from "../models/ConnectedSourceModel";

interface EngineState {
  engine: CircuitBoardEngine;

  setEngine: (engine: CircuitBoardEngine) => void;
  loadEngline: (engineJSON: string) => void;
  resetEngine: () => void;
  run: () => void;
}

interface PointerState {
  pointerPos: PositionModel;

  setPointerPos: (pos: PositionModel) => void;
}

interface GridPointState {
  showGridPoint: boolean;

  getGridPointPos: () => PositionModel;
}

interface CabligState {
  isCabling: boolean;
  cablingSource: CablingSourceModel;
  cablingFrom: PositionModel;
  cablingTo: PositionModel;
  cables: CableModel[];

  onStartCabling: (source: CablingSourceModel) => void;
  onCabling: (pointerPos: PositionModel) => void;
  onStopCabling: (target: CablingTargetModel) => void;
  removeCable: (cableId: string) => void;
}

interface ComponentFrameState {
  frameComponentId: string;
  isFrameVisible: boolean;

  setFrameVisible: (componentId: string) => void;
}

interface ComponentState {
  components: ComponentModel[];

  addComponent: (newComponent: ComponentModel) => void;
  removeComponent: (componentId: string) => void;
  onPinConnected: (componentId: string, source: ConnectedSourceModel) => void;
  onComponentEvent: (componentId: string, event: ComponentEventType) => void;
}

type BoardState = EngineState & PointerState & CabligState & GridPointState & ComponentFrameState & ComponentState;

// properties start with (get, set, add, on) is a function
const useBoard = create(immer<BoardState>((set, get) => ({})));

export default useBoard;
