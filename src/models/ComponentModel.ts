import BaseComponentPromptModel from "./BaseComponentPromptModel";
import BaseComponentStateModel from "./BaseComponentStateModel";
import ComponentLogicResultModel from "./ComponentLogicResultModel";
import ElectricalStatusModel from "./ElectricalStatusModel";
import PinConnectorModel from "./PinConnectorModel";
import PositionModel from "./PositionModel";
import { CollectionType, ComponentEventType, ComponentRunningEventType, RotateByType } from "./_Types";

export default interface ComponentModel<S extends BaseComponentStateModel = never, P extends BaseComponentPromptModel = never> {
  id: string;
  type: CollectionType;
  displayName: string;
  width: number;
  height: number;
  pos: PositionModel;
  offsetPos?: PositionModel;
  rotation: RotateByType;
  pins: PinConnectorModel[];

  // this function return the result of the state and pins,
  // the result will replaced the old data of this component in state.components
  // declare this function logic in their collection component eg. (Power.tsx)
  logic: (state: S, pins: PinConnectorModel[]) => ComponentLogicResultModel<S>;

  events?: Partial<Record<ComponentEventType, (state: S) => void>>;
  prompts: (componentId: string) => P;
  state: S;

  running?: {
    status: ElectricalStatusModel;
  };
  runningEvents?: Partial<Record<ComponentRunningEventType, (state: S) => S>>;
}
