import CableModel from "./CableModel";
import ElectricalStatusModel from "./ElectricalStatusModel";


export default interface RunningCableModel {
  id: string;
  cable: CableModel;
  status: ElectricalStatusModel;
}
