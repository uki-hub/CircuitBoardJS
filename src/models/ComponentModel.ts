import ComponentEventType from "../types/ComponentEventType";
import BaseComponentPromptModel from "./BaseComponentPromptModel";
import BaseComponentStateModel from "./BaseComponentStateModel";
import PinConnectorModel from "./PinConnectorModel";
import PositionModel from "./PositionModel";

export default interface ComponentModel<S extends BaseComponentStateModel = never, P extends BaseComponentPromptModel = never> {
  id: string;
  displayName: string;
  width: number;
  height: number;
  pos: PositionModel;
  pins: PinConnectorModel[];
  logic: (state: S) => S;
  event: Record<ComponentEventType, (state: S) => S>;
  state: S;
  prompt: P;
}
