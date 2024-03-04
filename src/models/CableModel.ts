import PositionModel from "./PositionModel";

export default interface CableModel {
  id: string;
  from: PositionModel;
  to: PositionModel;
  connectedCableIds: string[];
  connectedPin?: {
    id: string;
    componentId: string;
  };
}
