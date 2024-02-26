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
      <Rect componentType="component" id={props.id} width={40} height={40} fill="black" />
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
        connected: false,
        pos: {
          x: 0,
          y: 0,
        },
        connectedSources: [],
      },
      {
        id: engine.generateID("pin"),
        connected: false,
        pos: {
          x: 40,
          y: 0,
        },
        connectedSources: [],
      },
      {
        id: engine.generateID("pin"),
        connected: false,
        pos: {
          x: 0,
          y: 40,
        },
        connectedSources: [],
      },
      {
        id: engine.generateID("pin"),
        connected: false,
        pos: {
          x: 40,
          y: 40,
        },
        connectedSources: [],
      },
    ],
    logic: (state) => {
      return {
        active: false,
        hidup: false,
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
      active: true,
      hidup: true,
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
