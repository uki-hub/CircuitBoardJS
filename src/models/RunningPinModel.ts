import ElectricalStatusModel from "./ElectricalStatusModel";
import PinConnectorModel from "./PinConnectorModel";

export default interface RunningPinModel {
  id: string;
  pin: PinConnectorModel;
  status: ElectricalStatusModel;
}
