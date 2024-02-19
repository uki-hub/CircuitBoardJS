import ComponentEventType from "../types/ComponentEventType";
import BaseComponentPromptModel from "./BaseComponentPromptModel";
import BaseComponentStateModel from "./BaseComponentStateModel";
import PinConnectorModel from "./PinConnectorModel";
import PositionModel from "./PositionModel";
import { CollectionType } from "./_Types";

export default interface ComponentModel<S extends BaseComponentStateModel = never, P extends BaseComponentPromptModel = never> {
  id: string;
  type: CollectionType;
  displayName: string;
  width: number;
  height: number;
  pos: PositionModel;
  pins: PinConnectorModel[];
  logic: (state: S) => S;
  events: Record<ComponentEventType, (state: S) => S>;
  prompts: (state: S) => P;
  state: S;
}
