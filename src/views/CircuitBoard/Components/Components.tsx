import { useShallow } from "zustand/react/shallow";
import useCircuitBoard from "../../../stores/useCircuitBoard";
import SimpleBox, { SimpleBoxPrompt, SimpleBoxState } from "../Collections/SimpleBox";
import ComponentModel from "../../../models/ComponentModel";
import { useEffect } from "react";
import Power, { PowerPrompt, PowerState } from "../Collections/Power";
import Switch, { SwitchPrompt, SwitchState } from "../Collections/Switch";

const Components = () => {
  const { components } = useCircuitBoard(
    useShallow((state) => ({
      components: state.components,
    }))
  );

  useEffect(() => {
    console.log("Components rendering...");
  });

  return (
    <>
      {components.map((c, i) => {
        const key = `component${i}`;

        switch (c.type) {
          case "SimpleBox":
            const simpleBoxProps = c as unknown as ComponentModel<SimpleBoxState, SimpleBoxPrompt>;
          
            return <SimpleBox key={key} {...simpleBoxProps} />;

          case "Power":
            const powerProps = c as unknown as ComponentModel<PowerState, PowerPrompt>;

            return <Power key={key} {...powerProps} />;

          case "Switch":
            const swtichProps = c as unknown as ComponentModel<SwitchState, SwitchPrompt>;

            return <Switch key={key} {...swtichProps} />;
          default:
            break;
        }
      })}
    </>
  );
};

export default Components;
