import { useShallow } from "zustand/react/shallow";
import useCircuitBoard from "../../../stores/useCircuitBoard";
import SimpleBox, { SimpleBoxPrompt, SimpleBoxState } from "../Collections/SimpleBox";
import ComponentModel from "../../../models/ComponentModel";

const Components = () => {
  const { components } = useCircuitBoard(
    useShallow((state) => ({
      components: state.components,
    }))
  );

  return (
    <>
      {components.map((c, i) => {
        switch (c.type) {
          case "SimpleBox":
            const props = c as unknown as ComponentModel<SimpleBoxState, SimpleBoxPrompt>;

            return <SimpleBox key={`component${i}`} {...props} />;

          default:
            break;
        }
      })}
    </>
  );
};

export default Components;
