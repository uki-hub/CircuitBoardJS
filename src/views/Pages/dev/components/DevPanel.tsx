import { CircuitRunner } from "../../../../lib/CircuitRunner";
import useCircuitBoard from "../../../../stores/useCircuitBoard";
import DevStatus from "./DevStatus";

const DevPanel = () => {
  const circuitBoard = useCircuitBoard();

  return (
    <div className="w-full h-full flex flex-col overflow-y-auto bg-gray-200">
      <div className="w-full h-full flex flex-col gap-2 overflow-x-auto">
        {circuitBoard.cables.map((c) => (
          <span className="text-sm whitespace-nowrap" key={c.id}>
            {JSON.stringify(c)}
          </span>
        ))}
      </div>
      <DevStatus />
    </div>
  );
};

export default DevPanel;
