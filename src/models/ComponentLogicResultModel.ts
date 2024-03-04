import BaseComponentStateModel from "./BaseComponentStateModel";
import PinConnectorModel from "./PinConnectorModel";

export default interface ComponentLogicResultModel<S extends BaseComponentStateModel> {
  state: S;
  pins: PinConnectorModel[];
}
