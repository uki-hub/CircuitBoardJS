import { useShallow } from "zustand/react/shallow";
import useCircuitBoard from "../../../stores/useCircuitBoard";
import Cable from "./Cable";
import { useEffect } from "react";

const Cables = () => {
  const { cables } = useCircuitBoard(
    useShallow((state) => ({
      cables: state.cables,
    }))
  );

  useEffect(() => {
    console.log(`Cables(${cables.length}) rendering...`);
  }, [cables.length]);

  // reversing to make the first cable is the most top(root)
  const reversedCables = structuredClone(cables);
  reversedCables.reverse();

  return (
    <>
      {reversedCables.map((c, i) => (
        <Cable key={`cable-${i}`} id={c.id} points={[c.from!.x, c.from!.y, c.to!.x, c.to!.y]} />
      ))}
    </>
  );
};

export default Cables;
