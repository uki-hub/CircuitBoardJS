import { Image, Rect } from "react-konva";
import BaseComponentPromptModel from "../../../models/BaseComponentPromptModel";
import BaseComponentStateModel from "../../../models/BaseComponentStateModel";
import BaseComponent, { BaseComponentCreateProps } from "../Components/BaseComponent";
import ComponentModel from "../../../models/ComponentModel";
import useCollection from "../../../stores/useCollection";
import useCircuitBoard from "../../../stores/useCircuitBoard";
import useImage from "use-image";
import switchOff from "../../../assets/collections/switch_off.png";
import switchOn from "../../../assets/collections/switch_on.png";

const Switch = (props: ComponentModel<SwitchState, SwitchPrompt>) => {
  const state = props.state;

  const [img] = state.active ? useImage(switchOn) : useImage(switchOff);

  return (
    <BaseComponent<SwitchState, SwitchPrompt> {...props} type="Switch" displayName="Switch">
      {<Image image={img} />}
    </BaseComponent>
  );
};

Switch.Create = ({ initialPos }: BaseComponentCreateProps): ComponentModel<SwitchState, SwitchPrompt> => {
  //generate all the id including the pins and push the generated info to state, and assign generated info to the main component(Switch)
  const engine = useCircuitBoard.getState().engine;
  const collection = useCollection.getState().collections.Switch;

  const component: ComponentModel<SwitchState, SwitchPrompt> = {
    type: collection.type,
    displayName: collection.displayName,
    width: 40,
    height: 20,
    id: engine.generateID("component"),
    pos: initialPos,
    pins: [
      {
        id: engine.generateID("pin"),
        pos: {
          x: 0,
          y: 20,
        },
        connectedSources: [],
        type: "in",
      },
      {
        id: engine.generateID("pin"),
        pos: {
          x: 40,
          y: 20,
        },
        connectedSources: [],
        type: "out",
      },
    ],
    logic: (state, pins) => {
      return {
        pins: pins,
        state: state,
      };
    },
    prompts: (state) => ({
      hapus: () => {},
    }),
    state: {
      active: true,
    },
    runningEvents: {
      click: (state) => {
        return {
          active: !state.active,
        };
      },
    },
  };

  return component;
};

interface SwitchState extends BaseComponentStateModel {}

interface SwitchPrompt extends BaseComponentPromptModel {}

export type { SwitchState, SwitchPrompt };

export default Switch;
