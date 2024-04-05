import { Circle, Line, Rect } from "react-konva";
import BaseComponentPromptModel from "../../../models/BaseComponentPromptModel";
import BaseComponentStateModel from "../../../models/BaseComponentStateModel";
import BaseComponent, { BaseComponentCreateProps } from "../Components/BaseComponent";
import ComponentModel from "../../../models/ComponentModel";
import useCollection from "../../../stores/useCollection";
import useCircuitBoard from "../../../stores/useCircuitBoard";

const LED = (props: ComponentModel<LEDState, LEDPrompt>) => {
  const { state } = props;
  return (
    <BaseComponent<LEDState, LEDPrompt> {...props} type="LED" displayName="LED">
      <Line points={[0, 20, 10, 20]} strokeWidth={1.5} stroke={"black"} />
      <Circle componentType="component" x={20} y={20} width={20} height={20} strokeWidth={1.5} stroke={"gray"} fill="white" />
      <Line points={[30, 20, 40, 20]} strokeWidth={1.5} stroke={"black"} />
    </BaseComponent>
  );
};

LED.Create = ({ initialPos }: BaseComponentCreateProps): ComponentModel<LEDState, LEDPrompt> => {
  //generate all the id including the pins and push the generated info to state, and assign generated info to the main component(LED)
  const engine = useCircuitBoard.getState().engine;
  const collection = useCollection.getState().collections.LED;

  const component: ComponentModel<LEDState, LEDPrompt> = {
    type: collection.type,
    displayName: collection.displayName,
    width: 40,
    height: 20,
    id: engine.generateID("component"),
    pos: initialPos,
    offsetPos: {
      x: 0,
      y: 10,
    },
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

interface LEDState extends BaseComponentStateModel {}

interface LEDPrompt extends BaseComponentPromptModel {}

export type { LEDState, LEDPrompt };

export default LED;
