import { CableConnectedByType } from "./_Types";

export default interface ConnectedSourceModel {
  cableId: string;
  connectedBy: CableConnectedByType;
}
