import { Rect } from "react-konva";
import BaseComponentPromptModel from "../../../models/BaseComponentPromptModel";
import BaseComponentStateModel from "../../../models/BaseComponentStateModel";
import BaseComponent from "../Components/BaseComponent";

const SimpleBox = () => {
  return (
    <BaseComponent<SimpleBoxState, SimpleBoxPrompt>
      id="simpleBoxID"
      displayName="simpleBox"
      height={40}
      width={40}
      pos={{
        x: 80,
        y: 80,
      }}
      pins={[
        {
          id: "1",
          connected: false,
          active: false,
          pos: {
            x: 0,
            y: 0,
          },
        },
        {
          id: "1",
          connected: false,
          active: false,
          pos: {
            x: 40,
            y: 0,
          },
        },
        {
          id: "1",
          connected: false,
          active: false,
          pos: {
            x: 0,
            y: 40,
          },
        },
        {
          id: "1",
          connected: false,
          active: false,
          pos: {
            x: 40,
            y: 40,
          },
        },
      ]}
      event={{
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
      }}
      logic={(_) => ({
        active: true,
        hidup: true,
      })}
      prompt={{
        alert: () => {},
        hapus: () => {},
      }}
      state={{
        active: true,
        hidup: true,
      }}
    >
      <Rect componentType="component" width={40} height={40} id="component.uki" name="ukiname" fill="black" />
    </BaseComponent>
  );
};

SimpleBox.Create = () => {
  //generate all the id including the pins and push the generated info to state, and assign generated info to the main component(SimpleBox)
  return SimpleBox();
};

interface SimpleBoxState extends BaseComponentStateModel {
  hidup: boolean;
}

interface SimpleBoxPrompt extends BaseComponentPromptModel {
  alert: () => void;
}

export default SimpleBox;
