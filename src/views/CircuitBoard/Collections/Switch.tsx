import { Image, Line, Rect } from "react-konva";
import BaseComponentPromptModel from "../../../models/BaseComponentPromptModel";
import BaseComponentStateModel from "../../../models/BaseComponentStateModel";
import BaseComponent, { BaseComponentCreateProps } from "../Components/BaseComponent";
import ComponentModel from "../../../models/ComponentModel";
import useCollection from "../../../stores/useCollection";
import useCircuitBoard from "../../../stores/useCircuitBoard";

const Switch = (props: ComponentModel<SwitchState, SwitchPrompt>) => {
  const { state } = props;
  return (
    <BaseComponent<SwitchState, SwitchPrompt> {...props} type="Switch" displayName="Switch">
      <Rect id={props.id} componentType="component" width={40} height={20} />
      <Line points={[0, 20, 40, state.active ? 20 : 0]} stroke="black" strokeWidth={2} />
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
    rotation: 0,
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
    prompts: (componentId) => ({
      ...BaseComponent.CreateBasePrompt(componentId),
    }),
    state: {
      active: false,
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
