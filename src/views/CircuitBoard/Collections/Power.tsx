import { Rect } from "react-konva";
import BaseComponentPromptModel from "../../../models/BaseComponentPromptModel";
import BaseComponentStateModel from "../../../models/BaseComponentStateModel";
import BaseComponent, { BaseComponentCreateProps } from "../Components/BaseComponent";
import ComponentModel from "../../../models/ComponentModel";
import useCollection from "../../../stores/useCollection";
import useCircuitBoard from "../../../stores/useCircuitBoard";

const Power = (props: ComponentModel<PowerState, PowerPrompt>) => {
  return (
    <BaseComponent<PowerState, PowerPrompt> {...props} type="Power" displayName="Power">
      <Rect componentType="component" id={props.id} width={40} height={40} fill="yellow" />
    </BaseComponent>
  );
};

Power.Create = ({ initialPos }: BaseComponentCreateProps): ComponentModel<PowerState, PowerPrompt> => {
  //generate all the id including the pins and push the generated info to state, and assign generated info to the main component(Power)
  const engine = useCircuitBoard.getState().engine;
  const collection = useCollection.getState().collections.Power;

  const component: ComponentModel<PowerState, PowerPrompt> = {
    type: collection.type,
    displayName: collection.displayName,
    width: 40,
    height: 40,
    id: engine.generateID("component"),
    pos: initialPos,
    pins: [
      {
        id: engine.generateID("pin"),
        pos: {
          x: 40,
          y: 20,
        },
        connectedSources: [],
        active: true,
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
      alert: () => {},
    }),
    events: {
      click: (_) => ({
        active: true,
      }),
      mouseDown: (_) => ({
        active: true,
      }),
      mouseUp: (_) => ({
        active: true,
      }),
    },
    state: {
      active: true,
    },
  };

  return component;
};

interface PowerState extends BaseComponentStateModel {}

interface PowerPrompt extends BaseComponentPromptModel {}

export type { PowerState, PowerPrompt };

export default Power;
