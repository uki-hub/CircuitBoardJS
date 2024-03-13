import ConnectedPinModel from "./ConnectedPinModel";
import ElectricalStatusModel from "./ElectricalStatusModel";
import PositionModel from "./PositionModel";

export default interface CableModel {
  id: string;
  from: PositionModel;
  to: PositionModel;
  connectedCableIds: string[];
  connectedPins?: ConnectedPinModel[];

  running?: {
    status: ElectricalStatusModel;
  };
}
