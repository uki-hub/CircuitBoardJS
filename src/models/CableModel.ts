import ElectricalStatusModel from "./ElectricalStatusModel";
import PositionModel from "./PositionModel";

interface connectedPinModel {
  id: string;
  componentId: string;
}

export default interface CableModel {
  id: string;
  from: PositionModel;
  to: PositionModel;
  connectedCableIds: string[];
  connectedPins?: connectedPinModel[];

  running?: {
    status: ElectricalStatusModel;
  };
}
