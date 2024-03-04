import { Rect } from "react-konva";
import BaseComponentPromptModel from "../../../models/BaseComponentPromptModel";
import BaseComponentStateModel from "../../../models/BaseComponentStateModel";
import BaseComponent, { BaseComponentCreateProps } from "../Components/BaseComponent";
import ComponentModel from "../../../models/ComponentModel";
import useCollection from "../../../stores/useCollection";
import useCircuitBoard from "../../../stores/useCircuitBoard";

const SimpleBox = (props: ComponentModel<SimpleBoxState, SimpleBoxPrompt>) => {
  return (
    <BaseComponent<SimpleBoxState, SimpleBoxPrompt> {...props} type="SimpleBox" displayName="SimpleBox">
      <Rect componentType="component" id={props.id} width={40} height={40} fill={props.state.hidup ? "green" : "black"} />
    </BaseComponent>
  );
};

SimpleBox.Create = ({ initialPos }: BaseComponentCreateProps): ComponentModel<SimpleBoxState, SimpleBoxPrompt> => {
  //generate all the id including the pins and push the generated info to state, and assign generated info to the main component(SimpleBox)
  const engine = useCircuitBoard.getState().engine;
  const collection = useCollection.getState().collections.SimpleBox;

  const component: ComponentModel<SimpleBoxState, SimpleBoxPrompt> = {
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
          x: 0,
          y: 0,
        },
        connectedSources: [],
        active: false,
        type: "in",
      },
      {
        id: engine.generateID("pin"),
        pos: {
          x: 40,
          y: 0,
        },
        connectedSources: [],
        active: false,
        type: "in",
      },
      {
        id: engine.generateID("pin"),
        pos: {
          x: 0,
          y: 40,
        },
        connectedSources: [],
        active: false,
        type: "out",
      },
      {
        id: engine.generateID("pin"),
        pos: {
          x: 40,
          y: 40,
        },
        connectedSources: [],
        active: false,
        type: "out",
      },
    ],
    logic: (state, pins) => {
      const oldPins = [...pins];

      return {
        state: {
          active: true,
          hidup: true,
        },
        pins: [],
      };
    },
    prompts: (state) => ({
      hapus: () => {},
      alert: () => {},
    }),
    events: {
      click: (_) => ({
        active: true,
        hidup: true,
      }),
      mouseDown: (_) => ({
        active: true,
        hidup: true,
      }),
      mouseUp: (_) => ({
        active: true,
        hidup: true,
      }),
    },
    state: {
      active: false,
      hidup: false,
    },
  };

  return component;
};

interface SimpleBoxState extends BaseComponentStateModel {
  hidup: boolean;
}

interface SimpleBoxPrompt extends BaseComponentPromptModel {
  alert: () => void;
}

export type { SimpleBoxState, SimpleBoxPrompt };

export default SimpleBox;
