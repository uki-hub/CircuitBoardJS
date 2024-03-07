import BaseComponentPromptModel from "./BaseComponentPromptModel";
import BaseComponentStateModel from "./BaseComponentStateModel";
import ComponentModel from "./ComponentModel";
import ElectricalStatusModel from "./ElectricalStatusModel";
import RunningPinModel from "./RunningPinModel";

export default interface RunningComponentModel<S extends BaseComponentStateModel = never, P extends BaseComponentPromptModel = never> {
  id: string;
  state: S;
  pins: RunningPinModel[];
  component: ComponentModel<S, P>;
  status: ElectricalStatusModel;
}
