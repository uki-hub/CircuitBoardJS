import ConnectedSourceModel from "./ConnectedSourceModel";
import ElectricalStatusModel from "./ElectricalStatusModel";
import PositionModel from "./PositionModel";
import { PinType } from "./_Types";

export default interface PinConnectorModel {
  id: string;
  pos: PositionModel;
  connectedSources: ConnectedSourceModel[];
  type: PinType;

  running?: {
    status: ElectricalStatusModel;
  };
}
