import ConnectedSourceModel from "./ConnectedSourceModel";
import PositionModel from "./PositionModel";
import { PinType } from "./_Types";

export default interface PinConnectorModel {
  id: string;
  pos: PositionModel;
  connectedSources: ConnectedSourceModel[];
  active: boolean;
  type: PinType;
}
