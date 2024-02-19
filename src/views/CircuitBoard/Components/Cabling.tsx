import { useShallow } from "zustand/react/shallow";
import useCircuitBoard from "../../../stores/useCircuitBoard";
import Cable from "./Cable";

const Cabling = () => {
  const { cablingSource, getCablingPos, isCabling } = useCircuitBoard(
    useShallow((state) => ({
      // cabling
      isCabling: state.isCabling,
      cablingFrom: state.cablingFrom,
      cablingTo: state.cablingTo,
      cablingSource: state.cablingSource,

      getCablingPos: state.getCablingPos,
    }))
  );

  if (!isCabling) return <></>;

  return <Cable id={cablingSource!.newCableId} points={getCablingPos()} />;
};

export default Cabling;
