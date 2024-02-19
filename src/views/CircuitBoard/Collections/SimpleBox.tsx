import { Rect } from "react-konva";
import BaseComponentPromptModel from "../../../models/BaseComponentPromptModel";
import BaseComponentStateModel from "../../../models/BaseComponentStateModel";
import BaseComponent, { BaseComponentCreateProps } from "../Components/BaseComponent";
import { generateID } from "../../../lib/CircuitBoardEngine";
import ComponentModel from "../../../models/ComponentModel";
import useCircuitBoard from "../../../stores/useCircuitBoard";

const SimpleBox = (props: ComponentModel<SimpleBoxState, SimpleBoxPrompt>) => {
  return (
    <BaseComponent<SimpleBoxState, SimpleBoxPrompt> {...props} type="SimpleBox" displayName="SimpleBox">
      <Rect componentType="component" id={props.id} width={40} height={40} fill="black" />
    </BaseComponent>
  );
};

SimpleBox.Create = ({ initialPos, initialState }: BaseComponentCreateProps<SimpleBoxState>): void => {
  //generate all the id including the pins and push the generated info to state, and assign generated info to the main component(SimpleBox)

  const component: ComponentModel<SimpleBoxState, SimpleBoxPrompt> = {
    displayName: "SimpleBox",
    type: "SimpleBox",
    width: 40,
    height: 40,
    id: generateID("component"),
    pos: initialPos,
    pins: [
      {
        id: generateID("pin"),
        connected: false,
        active: false,
        pos: {
          x: 0,
          y: 0,
        },
      },
      {
        id: generateID("pin"),
        connected: false,
        active: false,
        pos: {
          x: 40,
          y: 0,
        },
      },
      {
        id: generateID("pin"),
        connected: false,
        active: false,
        pos: {
          x: 0,
          y: 40,
        },
      },
      {
        id: generateID("pin"),
        connected: false,
        active: false,
        pos: {
          x: 40,
          y: 40,
        },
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
    state: initialState ?? {
      active: true,
      hidup: true,
    },
  };

  useCircuitBoard.getState().addComponent(component as unknown as ComponentModel<never, never>);
};

interface SimpleBoxState extends BaseComponentStateModel {
  hidup: boolean;
}

interface SimpleBoxPrompt extends BaseComponentPromptModel {
  alert: () => void;
}

export type { SimpleBoxState, SimpleBoxPrompt };

export default SimpleBox;
