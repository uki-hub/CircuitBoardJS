import PositionModel from "./PositionModel";

export default interface CableModel {
  id: string;
  isRoot: boolean;
  active: boolean;
  from: PositionModel;
  to: PositionModel;
  cables: CableModel[];
}
