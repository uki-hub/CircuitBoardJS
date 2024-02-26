import ConnectedSourceModel from "./ConnectedSourceModel";
import PositionModel from "./PositionModel";

export default interface PinConnectorModel {
  id: string;
  pos: PositionModel;
  connectedSources: ConnectedSourceModel[];
}
