import ConnectedSourceModel from "./ConnectedSourceModel";
import PositionModel from "./PositionModel";

export default interface PinConnectorModel {
  id: string;
  pos: PositionModel;
  connected: boolean;
  active: boolean;
  connectedSource?: ConnectedSourceModel;
}
